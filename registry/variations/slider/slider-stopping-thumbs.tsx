/**
 * @title Range slider with collision behavior none
 * @description Stop each thumb when it reaches its neighbor.
 * @tags slider, range, controls
 */
"use client"

import { Slider } from "@/registry/components/slider-control"

export default function ClipBounds() {
  return (
    <div className="grid justify-items-center gap-2">
      <span className="text-sm font-medium">Trim clip</span>
      <Slider
        min={0}
        max={60}
        defaultValue={[8, 46]}
        aria-label="Trim clip"
        thumbLabels={["Start", "End"]}
      />
    </div>
  )
}
