/**
 * @title Slider with label and value
 * @description Show the current opacity next to the label.
 * @tags slider, range, controls
 */
"use client"

import { useState } from "react"
import { Slider } from "@/registry/components/slider-control"

export default function OpacityScale() {
  const [level, setLevel] = useState(65)
  return (
    <div className="grid gap-2">
      <div className="flex justify-between text-sm font-medium">
        Opacity<output className="tabular-nums">{level}%</output>
      </div>

      <Slider
        max={100}
        step={1}
        thumbLabels={["Opacity"]}
        value={level}
        onValueChange={setLevel}
      />
    </div>
  )
}
