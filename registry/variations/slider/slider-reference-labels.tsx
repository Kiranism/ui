/**
 * @title Slider with reference labels
 * @description Mark reference storage capacities beneath the track.
 * @tags slider, range, controls
 */
"use client"

import { useState } from "react"
import { Slider } from "@/registry/components/slider-control"

export default function StorageScale() {
  const [level, setLevel] = useState(128)
  return (
    <div className="grid gap-2">
      <div className="flex justify-between text-sm font-medium">
        Storage<output className="tabular-nums">{level} GB</output>
      </div>

      <Slider
        max={256}
        step={8}
        thumbLabels={["Storage"]}
        value={level}
        onValueChange={setLevel}
      />
      <div className="flex justify-between text-xs text-muted-foreground">
        {[0, 64, 128, 192, 256].map((n) => (
          <span key={n}>{n} GB</span>
        ))}
      </div>
    </div>
  )
}
