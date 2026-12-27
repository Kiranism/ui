/**
 * @title Object position sliders with reset
 * @description Adjust three axes and reset them to the origin.
 * @tags slider, range, controls
 */
"use client"

import { RotateCcwIcon } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  NumberInput,
  NumberInputGroup,
  NumberInputControl,
} from "@/registry/components/number-input"
import { Slider } from "@/registry/components/slider-control"

const min = -10
const max = 10
const defaultValues = { x: 0, y: 0, z: 0 }
const initialValues = { x: -2, y: 4, z: 2 }

export default function Particle() {
  const [values, setValues] = useState(initialValues)

  const updateValue = (axis: keyof typeof values, v: number | null) => {
    setValues((prev) => ({ ...prev, [axis]: v ?? 0 }))
  }

  return (
    <fieldset className="flex w-full flex-col gap-4">
      <legend>Object position</legend>
      <div className="flex flex-col gap-2">
        {(["x", "y", "z"] as const).map((axis) => (
          <div className="flex items-center gap-2" key={axis}>
            <span className="w-3 text-xs text-muted-foreground">
              {axis.toUpperCase()}
            </span>
            <Slider
              thumbLabels={[`${axis.toUpperCase()} position`]}
              className="flex-1"
              max={max}
              min={min}
              onValueChange={(v) => updateValue(axis, v)}
              value={values[axis]}
            />
            <NumberInput
              className="w-16"
              max={max}
              min={min}
              onValueChange={(v) => updateValue(axis, v)}
              value={values[axis]}
            >
              <NumberInputGroup>
                <NumberInputControl
                  aria-label={`Enter ${axis.toUpperCase()} value`}
                />
              </NumberInputGroup>
            </NumberInput>
          </div>
        ))}
      </div>
      <Button
        className="w-full"
        onClick={() => setValues(defaultValues)}
        variant="outline"
      >
        <RotateCcwIcon aria-hidden="true" className="-ms-1 opacity-64" />
        Reset
      </Button>
    </fieldset>
  )
}
