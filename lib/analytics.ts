import { track as vercelTrack } from "@vercel/analytics"

/**
 * Conversion events: pricing view, checkout click, purchase. Sent to Vercel
 * Web Analytics (enable it in the Vercel project; custom events need a Pro
 * plan), to Plausible when its script is on the page, and as a
 * `kiranism:track` DOM event so any other tool can listen.
 */
export type TrackEvent = "pricing_view" | "checkout_click" | "purchase"

type Props = Record<string, string | number | boolean>

declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: Props }) => void
  }
}

export function track(event: TrackEvent, props?: Props) {
  if (typeof window === "undefined") return
  window.plausible?.(event, props ? { props } : undefined)
  vercelTrack(event, props)
  window.dispatchEvent(
    new CustomEvent("kiranism:track", { detail: { event, props } })
  )
}
