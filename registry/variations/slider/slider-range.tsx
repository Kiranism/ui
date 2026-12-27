/**
 * @title Range slider
 * @description Choose the lower and upper bounds of a range.
 * @tags slider, range, controls
 */
"use client"

import { Slider } from "@/registry/components/slider-control"

export default function Particle() {
  return (
    <Slider
      thumbLabels={["Minimum value", "Maximum value"]}
      defaultValue={[25, 75]}
    />
  )
}
