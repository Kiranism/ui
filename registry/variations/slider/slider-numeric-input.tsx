/**
 * @title Slider with input
 * @description Keep a numeric input and slider in sync.
 * @tags slider, range, controls
 */
"use client"

import { useState } from "react"
import {
  NumberInput,
  NumberInputGroup,
  NumberInputControl,
} from "@/registry/components/number-input"
import { Slider } from "@/registry/components/slider-control"

const min = 0
const max = 150

export default function Particle() {
  const [value, setValue] = useState(25)

  return (
    <div className="flex items-center gap-4">
      <Slider
        thumbLabels={["Slider value"]}
        className="flex-1"
        max={max}
        min={min}
        onValueChange={setValue}
        value={value}
      />
      <NumberInput
        className="w-16 shrink-0"
        max={max}
        min={min}
        onValueChange={(v) => setValue(v ?? min)}
        value={value}
      >
        <NumberInputGroup>
          <NumberInputControl aria-label="Enter slider value" />
        </NumberInputGroup>
      </NumberInput>
    </div>
  )
}
