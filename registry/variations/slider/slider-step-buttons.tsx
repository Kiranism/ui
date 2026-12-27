/**
 * @title Slider with increment and decrement buttons
 * @description Step a credit allowance with decrement and increment buttons.
 * @tags slider, range, controls
 */
"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/registry/components/slider-control"

export default function MonthlyCredits() {
  const [credits, setCredits] = useState(100)
  const step = 5
  const limit = 250
  return (
    <div className="grid w-full gap-2">
      <div className="flex items-center justify-between gap-1">
        <output className="text-sm font-medium tabular-nums">
          {credits} credits/mo
        </output>
        <div className="flex gap-1">
          {[-step, step].map((delta) => {
            const next = credits + delta
            return (
              <Button
                size="xs"
                variant="outline"
                key={delta}
                aria-label={delta < 0 ? "Decrease value" : "Increase value"}
                disabled={next < 0 || next > limit}
                onClick={() => setCredits(next)}
              >
                {delta > 0 ? "+" : ""}
                {delta}
              </Button>
            )
          })}
        </div>
      </div>
      <Slider
        value={credits}
        step={step}
        max={limit}
        thumbLabels={["Credits"]}
        onValueChange={setCredits}
      />
    </div>
  )
}
