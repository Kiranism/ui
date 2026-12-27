/**
 * @title Range slider
 * @description Choose the lower and upper bounds of a range.
 * @tags slider, range, controls
 */
"use client"

import { Slider } from "@/registry/components/slider-control"

export default function TimeWindow() {
  return (
    <div className="grid justify-items-center gap-2">
      <span className="text-sm font-medium">Available hours</span>
      <Slider
        min={0}
        max={24}
        defaultValue={[9, 17]}
        aria-label="Available hours"
        thumbLabels={["Start", "End"]}
      />
    </div>
  )
}
