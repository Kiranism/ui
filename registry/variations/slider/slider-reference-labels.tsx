/**
 * @title Slider with reference labels
 * @description Mark reference storage capacities beneath the track.
 * @tags slider, range, controls
 */
"use client"

import { Slider } from "@/registry/components/slider-control"

export default function Particle() {
  return (
    <div className="w-full max-w-sm">
      <Slider
        thumbLabels={["Storage size in GB"]}
        defaultValue={15}
        max={35}
        min={5}
      />
      <div
        aria-label="Storage size reference values"
        className="mt-4 flex w-full items-center justify-between gap-1 text-xs font-medium text-muted-foreground"
        role="group"
      >
        <span>5 GB</span>
        <span>20 GB</span>
        <span>35 GB</span>
      </div>
    </div>
  )
}
