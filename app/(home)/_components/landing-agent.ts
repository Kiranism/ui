"use client"

import {
  createAgent,
  type AgentAction,
  type AgentStep,
} from "@ui-sdk/react/agent"

/**
 * Shows a step before it runs: the cursor gliding to the control. The
 * bridge waits for it, so a visitor sees what's about to change.
 */
export type Presenter = (
  step: AgentAction,
  signal: AbortSignal
) => Promise<void>

let presenter: Presenter | null = null

/** Sets the presenter for every step. Returns a function that removes it. */
export function setPresenter(next: Presenter) {
  presenter = next
  return () => {
    if (presenter === next) presenter = null
  }
}

export async function presentStep(step: AgentAction, signal: AbortSignal) {
  await presenter?.(step, signal).catch(() => {})
  return !signal.aborted
}

let agent: ReturnType<typeof createAgent> | null = null

/**
 * The landing's agent bridge (UI SDK `createAgent`), created on first use in
 * the browser. It reads and drives the UI SDK components on the page, like
 * the CRM page in the hero.
 */
export function getAgent() {
  if (typeof window === "undefined") return null
  agent ??= createAgent({
    allow: (step, { signal }) => presentStep(step, signal),
  })
  if (process.env.NODE_ENV === "development") {
    ;(window as { landingAgent?: typeof agent }).landingAgent = agent
  }
  return agent
}

export type { AgentAction, AgentStep }
