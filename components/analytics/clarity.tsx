"use client"

import Link from "next/link"
import Script from "next/script"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"

import { Button } from "@/components/ui/button"
import { observeUsage, setAnalyticsConsent, trackPage } from "@/lib/usage"

const storageKey = "kiranism:clarity-consent:v1"
type Choice = "yes" | "no"

function readChoice() {
  try {
    const value = localStorage.getItem(storageKey)
    if (value === "yes" || value === "no") return value
  } catch {
    // In private browsing, keep the choice in this tab.
  }
}

// Mounted inside ClientPreview. Never load the tag inside a demo iframe.
export function Clarity({ projectId }: { projectId: string }) {
  const [choice, setChoice] = useState(readChoice)
  const path = usePathname()
  const viewed = useRef<string | null>(null)
  const topLevel = window.self === window.top
  const allowed = topLevel && choice === "yes"
  useEffect(() => {
    if (!allowed) return
    setAnalyticsConsent(true)
    return observeUsage()
  }, [allowed])
  useEffect(() => {
    if (allowed && viewed.current !== path) {
      viewed.current = path
      trackPage()
    }
  }, [allowed, path])
  useEffect(() => {
    function sync(event: StorageEvent) {
      if (event.key === storageKey && readChoice() !== choice) location.reload()
    }
    window.addEventListener("storage", sync)
    return () => window.removeEventListener("storage", sync)
  }, [choice])

  function choose(next: Choice) {
    try {
      localStorage.setItem(storageKey, next)
    } catch {}
    setChoice(next)
    if (allowed && next === "no") {
      setAnalyticsConsent(false)
      // Unload the recorder, including its automatic DOM listeners.
      location.reload()
    }
  }

  if (!topLevel) return null
  return (
    <>
      {allowed && (
        <Script
          id="kiranism-clarity"
          src={`https://www.clarity.ms/tag/${projectId}`}
        />
      )}
      {(!choice || path === "/legal/privacy") && (
        <aside
          aria-label="Analytics preferences"
          className="fixed inset-x-3 bottom-3 z-50 mx-auto flex max-w-2xl flex-wrap items-center gap-3 rounded-xl border bg-background p-4 text-sm shadow-lg"
        >
          <p className="min-w-56 flex-1">
            {choice
              ? `Optional analytics are ${allowed ? "on" : "off"}.`
              : "Allow Microsoft Clarity cookies, click tracking and masked session recordings to help improve the docs?"}{" "}
            <Link
              className="underline underline-offset-2"
              href="/legal/privacy"
            >
              Privacy
            </Link>
          </p>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={choice === "no"}
              onClick={() => choose("no")}
            >
              Decline
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={allowed}
              onClick={() => choose("yes")}
            >
              Allow
            </Button>
          </div>
        </aside>
      )}
    </>
  )
}
