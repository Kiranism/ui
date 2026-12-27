/**
 * @title Disabled slider
 * @description Present a fixed value on a disabled control.
 * @tags slider, range, controls
 */
"use client"

import { Slider } from "@/registry/components/slider-control"

export default function Particle() {
  return <Slider thumbLabels={["Brightness"]} defaultValue={50} disabled />
}
