/**
 * @title Slider with labels above
 * @description Show the low and high ends of the scale above the track.
 * @tags slider, range, controls
 */
"use client"

import { useState } from "react"
import { Slider } from "@/registry/components/slider-control"

export default function ContrastScale() {
  const [level, setLevel] = useState(40)
  return (
    <div className="grid gap-2">
      <div className="flex justify-between text-sm font-medium">
        Contrast<output className="tabular-nums">{level}%</output>
      </div>
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>Soft</span>
        <span>Bold</span>
      </div>
      <Slider
        max={100}
        step={1}
        thumbLabels={["Contrast"]}
        value={level}
        onValueChange={setLevel}
      />
    </div>
  )
}
