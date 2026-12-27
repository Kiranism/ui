/**
 * @title Basic slider
 * @description Adjust a single value with a slider thumb.
 * @tags slider, range, controls
 */
"use client"

import { Slider } from "@/registry/components/slider-control"

export default function Particle() {
  return <Slider thumbLabels={["Value"]} defaultValue={50} />
}
