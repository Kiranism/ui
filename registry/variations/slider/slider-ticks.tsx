/**
 * @title Slider with ticks
 * @description Show ticks at each step and label alternate steps.
 * @tags slider, range, controls
 */
"use client"

import { useState } from "react"
import { Slider } from "@/registry/components/slider-control"

export default function ReviewInterval() {
  const [days, setDays] = useState(4)
  return (
    <div className="grid gap-1">
      <output className="text-sm">
        Review every {days} {days === 1 ? "day" : "days"}
      </output>
      <Slider
        min={1}
        max={9}
        value={days}
        onValueChange={setDays}
        thumbLabels={["Days between reviews"]}
      />
      <div
        aria-hidden="true"
        className="flex justify-between px-1 text-xs text-muted-foreground tabular-nums"
      >
        {Array.from({ length: 9 }, (_, i) => (
          <span key={i} className="grid w-2 justify-items-center gap-1">
            <span
              className={
                i % 2 ? "h-1 w-px bg-border" : "h-2 w-px bg-foreground/60"
              }
            />
            {i % 2 === 0 && i + 1}
          </span>
        ))}
      </div>
    </div>
  )
}
