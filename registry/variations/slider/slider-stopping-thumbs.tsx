/**
 * @title Range slider with collision behavior none
 * @description Stop each thumb when it reaches its neighbor.
 * @tags slider, range, controls
 */
"use client"

import { Slider } from "@/registry/components/slider-control"

export default function Particle() {
  return (
    <Slider
      thumbLabels={["Minimum value", "Maximum value"]}
      defaultValue={[25, 75]}
      aria-label="Range with stopping thumbs"
    />
  )
}
