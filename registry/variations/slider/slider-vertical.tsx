/**
 * @title Vertical slider
 * @description Adjust a single value on a vertical axis.
 * @tags slider, range, controls
 */
"use client"

import { Slider } from "@/registry/components/slider-control"

export default function Particle() {
  return (
    <Slider thumbLabels={["Value"]} defaultValue={50} orientation="vertical" />
  )
}
