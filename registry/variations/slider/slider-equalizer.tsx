/**
 * @title Equalizer with vertical sliders
 * @description Adjust five independent frequency bands.
 * @tags slider, range, controls
 */
"use client"

import { useState } from "react"
import { Slider } from "@/registry/components/slider-control"

export default function TrackEqualizer() {
  const [levels, setLevels] = useState([3, 0, -2, 1, 4])
  return (
    <fieldset className="grid grid-cols-5 gap-1">
      <legend className="mb-3 text-sm font-medium">Equalizer · dB</legend>
      {["80 Hz", "320 Hz", "1 kHz", "3 kHz", "12 kHz"].map((hz, index) => (
        <div key={hz} className="grid justify-items-center gap-2 text-xs">
          <output className="tabular-nums">
            {levels[index] > 0 ? "+" : ""}
            {levels[index]}
          </output>
          <Slider
            orientation="vertical"
            thumbLabels={[hz + " gain"]}
            min={-12}
            max={12}
            value={levels[index]}
            onValueChange={(gain) =>
              setLevels(levels.map((db, i) => (i === index ? gain : db)))
            }
          />
          <span className="text-muted-foreground">{hz}</span>
        </div>
      ))}
    </fieldset>
  )
}
