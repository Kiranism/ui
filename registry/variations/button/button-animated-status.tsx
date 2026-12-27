/**
 * @title Button with an animated status dot
 * @description Show a pulsing presence indicator that respects reduced motion.
 * @tags controls, status
 */
"use client"

import { Toggle } from "@ui-sdk/react/toggle"
import { buttonVariants } from "@/components/ui/button"

import * as React from "react"

export default function PresenceButton() {
  const [online, setOnline] = React.useState(true)

  return (
    <Toggle
      className={buttonVariants({
        variant: "outline",
      })}
      aria-label="Online status"
      pressed={online}
      onPressedChange={setOnline}
    >
      <span aria-hidden="true" className="relative flex size-2 shrink-0">
        {online && (
          <span className="absolute inset-0 rounded-full bg-chart-3/75 motion-safe:animate-ping" />
        )}
        <span
          className={
            online
              ? "relative size-full rounded-full bg-chart-3"
              : "relative size-full rounded-full bg-muted-foreground"
          }
        />
      </span>
      {online ? "Online" : "Offline"}
    </Toggle>
  )
}
