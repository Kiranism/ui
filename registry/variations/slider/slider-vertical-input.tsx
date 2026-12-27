/**
 * @title Vertical slider with input
 * @description Pair a numeric input with a vertical slider.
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
const max = 100

export default function Particle() {
  const [value, setValue] = useState(25)

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <Slider
        thumbLabels={["Slider value"]}
        max={max}
        min={min}
        onValueChange={setValue}
        orientation="vertical"
        value={value}
      />
      <NumberInput
        className="w-16"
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
