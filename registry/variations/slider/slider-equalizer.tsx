/**
 * @title Equalizer with vertical sliders
 * @description Adjust five independent frequency bands.
 * @tags slider, range, controls
 */
"use client"

import { Slider } from "@/registry/components/slider-control"

const bands = [
  { label: "60 Hz", value: 2 },
  { label: "250 Hz", value: 1 },
  { label: "1k", value: -1 },
  { label: "4k", value: -3 },
  { label: "16k", value: 2 },
]

export default function Particle() {
  return (
    <div className="flex justify-center gap-4 sm:gap-8">
      {bands.map((band) => (
        <div key={band.label} className="grid justify-items-center gap-2">
          <Slider
            thumbLabels={[band.label]}
            defaultValue={band.value}
            max={5}
            min={-5}
            orientation="vertical"
          />
          <span aria-hidden="true" className="text-xs text-muted-foreground">
            {band.label}
          </span>
        </div>
      ))}
    </div>
  )
}
