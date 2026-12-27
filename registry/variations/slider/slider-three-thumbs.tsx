/**
 * @title Slider with 3 thumbs
 * @description Adjust three thresholds on a single track.
 * @tags slider, range, controls
 */
"use client"

import { Slider } from "@/registry/components/slider-control"

export default function Milestones() {
  return (
    <div className="grid justify-items-center gap-2">
      <span className="text-sm font-medium">Milestones</span>
      <Slider
        defaultValue={[15, 55, 90]}
        aria-label="Milestones"
        thumbLabels={["First milestone", "Second milestone", "Third milestone"]}
      />
    </div>
  )
}
