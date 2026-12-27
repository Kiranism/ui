/**
 * @title Slider with labels above
 * @description Show the low and high ends of the scale above the track.
 * @tags slider, range, controls
 */
"use client"

import { Slider } from "@/registry/components/slider-control"

export default function Particle() {
  return (
    <div className="w-full max-w-sm">
      <div
        aria-hidden="true"
        className="mb-3 flex w-full items-center justify-between gap-2 text-xs font-medium text-muted-foreground"
      >
        <span>Low</span>
        <span>High</span>
      </div>
      <Slider
        thumbLabels={["Intensity level from low to high"]}
        defaultValue={50}
        step={10}
      />
    </div>
  )
}
