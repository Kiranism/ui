"use client"

import * as React from "react"
import { elementOf } from "@ui-sdk/react/observe"

import { cn } from "@/lib/utils"

import { setPresenter, type AgentAction } from "./landing-agent"

type Point = { x: number; y: number }
type Box = { top: number; left: number; width: number; height: number }

const MOVE_MS = 550
const LINGER_MS = 260
const HIDE_AFTER_MS = 2500

function wait(ms: number, signal: AbortSignal) {
  return new Promise<void>((resolve) => {
    if (signal.aborted || ms <= 0) return resolve()
    const timer = setTimeout(resolve, ms)
    signal.addEventListener(
      "abort",
      () => {
        clearTimeout(timer)
        resolve()
      },
      { once: true }
    )
  })
}

/**
 * Keeps the cursor above everything. UI SDK popups open in the browser's top
 * layer, above any z-index, so the cursor is a popover too, shown again to be
 * the newest one there.
 */
function raise(layer: HTMLElement | null) {
  if (!layer?.isConnected) return
  if (layer.matches(":popover-open")) layer.hidePopover()
  layer.showPopover()
}

/**
 * Waits for what's moving `element` to stop, like a list zooming in around
 * it, so its box is where it comes to rest. Never longer than `ms`.
 */
function settled(element: HTMLElement, ms: number, signal: AbortSignal) {
  const moving = document.getAnimations().filter((animation) => {
    const target = (animation.effect as KeyframeEffect | null)?.target
    return (
      animation.playState === "running" &&
      animation.effect?.getTiming().iterations !== Infinity &&
      target instanceof Element &&
      target.contains(element)
    )
  })
  if (moving.length === 0) return Promise.resolve()
  return Promise.race([
    Promise.all(moving.map((animation) => animation.finished.catch(() => {}))),
    wait(ms, signal),
  ])
}

const nextFrame = () =>
  new Promise((resolve) => requestAnimationFrame(() => resolve(null)))

const ITEM_ROLES = ["option", "menuitem", "menuitemcheckbox", "menuitemradio"]
  .map((role) => `[role="${role}"]`)
  .join(",")

const squash = (text: string) =>
  text.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")

/** The item a step picks when its list or menu is open: Energy, Ava Patel. */
function itemOf(step: AgentAction, control: HTMLElement) {
  if (!["setValue", "press"].includes(step.action)) return null
  const [first] = step.args ?? []
  if (step.component === "tabs") {
    const tabs = control.closest('[role="tablist"]') ?? control
    return [...tabs.querySelectorAll<HTMLElement>('[role="tab"]')].find(
      (tab) => squash(tab.textContent ?? "") === squash(String(first))
    )
  }
  const choices = (Array.isArray(first) ? first : [first])
    .filter((choice): choice is string => typeof choice === "string")
    .map(squash)
  if (choices.length === 0) return null
  const popups = [control, ...control.querySelectorAll("[aria-controls]")]
    .map((element) => element.getAttribute("aria-controls"))
    .flatMap((id) => (id ? [document.getElementById(id)] : []))
    .filter(Boolean) as HTMLElement[]
  if (popups.length === 0) {
    popups.push(
      ...document.querySelectorAll<HTMLElement>(
        '[role="listbox"], [role="menu"]'
      )
    )
  }
  const items = popups
    .flatMap((root) => [...root.querySelectorAll<HTMLElement>(ITEM_ROLES)])
    .filter((item) => item.getClientRects().length > 0)
  // An option's text can carry more than its label, like a count
  // ("Qualified103"): match the whole text first, then its start.
  const named = (exact: boolean) =>
    items.filter((item) => {
      const text = squash(item.textContent ?? "")
      return choices.some((choice) =>
        exact ? text === choice : text.startsWith(choice)
      )
    })
  const matches = named(true).length > 0 ? named(true) : named(false)
  const picked = (item: HTMLElement) =>
    item.getAttribute("aria-selected") === "true" ||
    item.getAttribute("aria-checked") === "true"
  // Prefer one that isn't picked yet: the one this step adds.
  return matches.find((item) => !picked(item)) ?? matches[0] ?? null
}

/** Whether a box is on screen, so the cursor never pulls the page along. */
const onScreen = (rect: DOMRect) =>
  rect.bottom > 0 &&
  rect.top < window.innerHeight &&
  rect.right > 0 &&
  rect.left < window.innerWidth

/**
 * The agent's cursor. Before each step it glides to the control, says what
 * it's about to do and rings it. Purely visual: hidden from agents and
 * assistive tech, never in the way of the pointer.
 */
export function AgentCursor({
  describe,
  from,
}: {
  /** What the label says for a step, like "Set Stage to Qualified". */
  describe: (step: AgentAction) => string
  /** Where the cursor first appears, like the demo's status bar. */
  from: () => Point
}) {
  const [point, setPoint] = React.useState<Point | null>(null)
  const [label, setLabel] = React.useState("")
  const [ring, setRing] = React.useState<Box | null>(null)
  const [animate, setAnimate] = React.useState(true)
  const hideTimer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  const ringTimer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  const current = React.useRef<Point | null>(null)
  const layer = React.useRef<HTMLDivElement>(null)
  const describeRef = React.useRef(describe)
  const fromRef = React.useRef(from)
  React.useEffect(() => {
    describeRef.current = describe
    fromRef.current = from
  })

  // A popup a step opens lands above the cursor: lift it back on top.
  React.useEffect(() => {
    const onToggle = (event: Event) => {
      const opened = (event as ToggleEvent).newState === "open"
      if (opened && event.target !== layer.current && current.current) {
        raise(layer.current)
      }
    }
    document.addEventListener("toggle", onToggle, true)
    return () => document.removeEventListener("toggle", onToggle, true)
  }, [])

  React.useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")

    const hide = () => {
      clearTimeout(hideTimer.current)
      clearTimeout(ringTimer.current)
      current.current = null
      setRing(null)
      setPoint(null)
      layer.current?.hidePopover?.()
    }

    window.addEventListener("scroll", hide, { passive: true })
    const remove = setPresenter(async (step, signal) => {
      signal.addEventListener("abort", hide, { once: true })
      let element: HTMLElement | null = null
      try {
        element = elementOf(step.ref)
      } catch {
        return
      }
      if (!element?.isConnected) return
      element = itemOf(step, element) ?? element
      await nextFrame()
      await settled(element, 500, signal)
      if (signal.aborted) return
      const rect = element.getBoundingClientRect()
      if ((!rect.width && !rect.height) || !onScreen(rect)) return

      clearTimeout(hideTimer.current)
      clearTimeout(ringTimer.current)
      setRing(null)
      raise(layer.current)

      if (!current.current) {
        setAnimate(false)
        const start = fromRef.current()
        current.current = start
        setPoint(start)
        await nextFrame()
        await nextFrame()
      }
      if (signal.aborted || !current.current) return
      setAnimate(!reduced.matches)
      const target = {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      }
      current.current = target
      setPoint(target)
      setLabel(describeRef.current(step))
      await wait(reduced.matches ? 0 : MOVE_MS, signal)
      if (signal.aborted || !current.current) return

      setRing({
        top: rect.top,
        left: rect.left,
        width: rect.width,
        height: rect.height,
      })
      await wait(LINGER_MS, signal)
      if (signal.aborted || !current.current) return

      ringTimer.current = setTimeout(() => setRing(null), 700)
      hideTimer.current = setTimeout(hide, HIDE_AFTER_MS)
    })

    return () => {
      remove()
      window.removeEventListener("scroll", hide)
      clearTimeout(hideTimer.current)
      clearTimeout(ringTimer.current)
    }
  }, [])

  return (
    <div
      ref={layer}
      popover="manual"
      data-agent-hidden
      aria-hidden
      className="pointer-events-none fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden border-0 bg-transparent p-0"
    >
      {ring && (
        <div
          className="absolute rounded-md bg-chart-1/5 ring-2 ring-chart-1/60 duration-150 motion-safe:animate-in motion-safe:zoom-in-95 motion-safe:fade-in"
          style={{
            top: ring.top - 3,
            left: ring.left - 3,
            width: ring.width + 6,
            height: ring.height + 6,
          }}
        />
      )}
      {point && (
        <div
          className={cn(
            "absolute top-0 left-0",
            animate &&
              "transition-transform duration-[550ms] ease-[cubic-bezier(0.22,0.8,0.25,1)]"
          )}
          style={{ transform: `translate(${point.x}px, ${point.y}px)` }}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            className="text-chart-1 drop-shadow-md"
            fill="currentColor"
          >
            <path
              d="M4.5 2.8 19.6 10a1 1 0 0 1-.1 1.8l-6.2 2.1-2.6 6.2a1 1 0 0 1-1.8-.1L2.8 4.5a1.2 1.2 0 0 1 1.7-1.7Z"
              className="stroke-background"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
          {label && (
            <span
              className={cn(
                "absolute top-5 max-w-[min(20rem,calc(100vw-2rem))] truncate rounded-md bg-chart-1 px-2 py-1 text-xs font-medium whitespace-nowrap text-white shadow-md dark:text-background",
                point.x > window.innerWidth / 2 ? "right-1" : "left-4"
              )}
            >
              {label}
            </span>
          )}
        </div>
      )}
    </div>
  )
}
