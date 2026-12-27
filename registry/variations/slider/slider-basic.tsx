/**
 * @title Basic slider
 * @description Adjust a single value with a slider thumb.
 * @tags slider, range, controls
 */
"use client"

import { Slider } from "@/registry/components/slider-control"

export default function PlaybackSpeed() {
  return (
    <div className="grid justify-items-center gap-2">
      <span className="text-sm font-medium">Playback speed</span>
      <Slider
        min={0.5}
        max={2}
        step={0.25}
        defaultValue={1}
        aria-label="Playback speed"
        thumbLabels={["Playback speed"]}
      />
    </div>
  )
}
