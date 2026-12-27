/**
 * @title Slider with 3 thumbs
 * @description Adjust three thresholds on a single track.
 * @tags slider, range, controls
 */
"use client"

import { Slider } from "@/registry/components/slider-control"

export default function Particle() {
  return (
    <Slider
      thumbLabels={["Low", "Medium", "High"]}
      defaultValue={[20, 50, 80]}
    />
  )
}
