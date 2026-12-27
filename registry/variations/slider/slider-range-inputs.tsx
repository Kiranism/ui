/**
 * @title Range slider with inputs
 * @description Edit either range endpoint with a numeric input.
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
const max = 50

export default function Particle() {
  const [values, setValues] = useState([0, 20])

  const updateValue = (index: number, newValue: number | null) => {
    const v = newValue ?? min
    setValues((prev) => {
      const next = [...prev]
      if (index === 0) {
        next[0] = Math.min(v, prev[1] ?? max)
      } else {
        next[1] = Math.max(v, prev[0] ?? min)
      }
      return next
    })
  }

  return (
    <div className="flex items-center gap-2">
      <NumberInput
        className="w-16 shrink-0"
        max={values[1]}
        min={min}
        onValueChange={(v) => updateValue(0, v)}
        value={values[0]}
      >
        <NumberInputGroup>
          <NumberInputControl aria-label="Minimum value" />
        </NumberInputGroup>
      </NumberInput>
      <Slider
        thumbLabels={["Minimum value", "Maximum value"]}
        className="flex-1"
        max={max}
        min={min}
        onValueChange={setValues}
        value={values}
      />
      <NumberInput
        className="w-16 shrink-0"
        max={max}
        min={values[0]}
        onValueChange={(v) => updateValue(1, v)}
        value={values[1]}
      >
        <NumberInputGroup>
          <NumberInputControl aria-label="Maximum value" />
        </NumberInputGroup>
      </NumberInput>
    </div>
  )
}
