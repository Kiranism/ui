/**
 * @title Vertical range slider
 * @description Pick an interval on a vertical track.
 * @tags slider, range, controls
 */
"use client"

import { Slider } from "@/registry/components/slider-control"

export default function Particle() {
  return (
    <div className="flex h-40 items-center justify-center">
      <Slider
        thumbLabels={["Minimum value", "Maximum value"]}
        defaultValue={[25, 75]}
        orientation="vertical"
      />
    </div>
  )
}
