/**
 * @title Range slider with inputs
 * @description Edit either range endpoint with a numeric input.
 * @tags slider, range, controls
 */
"use client"

import { useState } from "react"
import { Slider } from "@/registry/components/slider-control"
import {
  NumberInput,
  NumberInputGroup,
  NumberInputControl,
} from "@/registry/components/number-input"

export default function DurationWindow() {
  const [windowMinutes, setWindowMinutes] = useState([15, 45])
  const [start, end] = windowMinutes
  return (
    <fieldset className="grid min-w-0 gap-2">
      <legend className="mb-2 text-sm font-medium">Duration in minutes</legend>
      <div className="flex items-center gap-3">
        <NumberInput
          value={start}
          min={0}
          max={end}
          onValueChange={(minutes) =>
            setWindowMinutes([Math.min(end, minutes ?? 0), end])
          }
        >
          <NumberInputGroup>
            <NumberInputControl aria-label="Minimum minutes" />
          </NumberInputGroup>
        </NumberInput>
        <span className="text-xs text-muted-foreground">to</span>
        <NumberInput
          value={end}
          min={start}
          max={120}
          onValueChange={(minutes) =>
            setWindowMinutes([start, Math.max(start, minutes ?? 120)])
          }
        >
          <NumberInputGroup>
            <NumberInputControl aria-label="Maximum minutes" />
          </NumberInputGroup>
        </NumberInput>
      </div>
      <Slider
        max={120}
        value={windowMinutes}
        onValueChange={setWindowMinutes}
        thumbLabels={["Minimum duration", "Maximum duration"]}
      />
    </fieldset>
  )
}
