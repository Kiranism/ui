/**
 * @title Vertical range slider
 * @description Pick an interval on a vertical track.
 * @tags slider, range, controls
 */
"use client"

import { Slider } from "@/registry/components/slider-control"

export default function TemperatureLimits() {
  return (
    <div className="grid justify-items-center gap-2">
      <span className="text-sm font-medium">Temperature</span>
      <Slider
        orientation="vertical"
        min={-10}
        max={40}
        defaultValue={[16, 24]}
        aria-label="Temperature"
        thumbLabels={["Start", "End"]}
      />
    </div>
  )
}
