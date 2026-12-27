/**
 * @title Slider with increment and decrement buttons
 * @description Step a credit allowance with decrement and increment buttons.
 * @tags slider, range, controls
 */
"use client"

import { MinusIcon, PlusIcon } from "lucide-react"
import { createSliderController } from "@ui-sdk/react/slider"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Field } from "@/components/ui/field"
import { Slider } from "@/registry/components/slider-control"

const min = 0
const max = 200
const step = 5

export default function Particle() {
  const [slider] = useState(() => createSliderController<number>())
  const [value, setValue] = useState(100)

  return (
    <Field>
      <span className="text-sm tabular-nums">{value} credits/mo</span>
      <div className="flex items-center gap-2">
        <Button
          aria-label="Decrease value"
          disabled={value === min}
          onClick={() => slider.setValue(slider.getValue() - step)}
          size="icon"
          variant="outline"
        >
          <MinusIcon aria-hidden="true" />
        </Button>
        <Slider
          controller={slider}
          thumbLabels={["Credits"]}
          className="flex-1"
          max={max}
          min={min}
          onValueChange={setValue}
          step={step}
          value={value}
        />
        <Button
          aria-label="Increase value"
          disabled={value === max}
          onClick={() => slider.setValue(slider.getValue() + step)}
          size="icon"
          variant="outline"
        >
          <PlusIcon aria-hidden="true" />
        </Button>
      </div>
    </Field>
  )
}
