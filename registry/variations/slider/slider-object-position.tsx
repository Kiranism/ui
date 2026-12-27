/**
 * @title Object position sliders with reset
 * @description Adjust three axes and reset them to the origin.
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
import { Button } from "@/components/ui/button"

export default function ScenePosition() {
  const [point, setPoint] = useState([12, -8, 0])
  return (
    <fieldset className="grid min-w-0 gap-1">
      <legend className="mb-1 text-sm font-medium">Object position</legend>
      {["X", "Y", "Z"].map((axis, i) => (
        <div
          key={axis}
          className="grid grid-cols-[1rem_1fr_4rem] items-center gap-3 text-xs"
        >
          <span>{axis}</span>
          <Slider
            thumbLabels={[axis + " position"]}
            min={-50}
            max={50}
            value={point[i]}
            onValueChange={(n) =>
              setPoint(point.map((v, k) => (k === i ? n : v)))
            }
          />
          <NumberInput
            min={-50}
            max={50}
            value={point[i]}
            onValueChange={(n) =>
              setPoint(point.map((v, k) => (k === i ? (n ?? 0) : v)))
            }
          >
            <NumberInputGroup>
              <NumberInputControl aria-label={"Enter " + axis + " position"} />
            </NumberInputGroup>
          </NumberInput>
        </div>
      ))}
      <Button
        variant="outline"
        size="sm"
        className="mt-2"
        disabled={point.every((n) => n === 0)}
        onClick={() => setPoint([0, 0, 0])}
      >
        Reset to origin
      </Button>
    </fieldset>
  )
}
