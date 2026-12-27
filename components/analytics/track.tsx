"use client"

import * as React from "react"

import { track, type TrackEvent } from "@/lib/analytics"

type Props = Record<string, string | number | boolean>

/** Sends one event when the page mounts, like a pricing view. */
export function TrackView({
  event,
  props,
}: {
  event: TrackEvent
  props?: Props
}) {
  const sent = React.useRef(false)
  React.useEffect(() => {
    if (sent.current) return
    sent.current = true
    track(event, props)
  }, [event, props])
  return null
}

/** A link that sends an event when it's followed, like a checkout button. */
export function TrackedLink({
  event,
  props,
  onClick,
  ...rest
}: React.ComponentProps<"a"> & { event: TrackEvent; props?: Props }) {
  return (
    <a
      {...rest}
      onClick={(e) => {
        track(event, props)
        onClick?.(e)
      }}
    />
  )
}
