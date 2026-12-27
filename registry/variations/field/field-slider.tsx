/**
 * @title Field with a slider
 * @description Label the slider and announce the optional setting and its value.
 * @tags form, controls
 */
"use client"

import { useId } from "react"
import { Field, FieldTitle, FieldDescription } from "@/components/ui/field"
import { Slider, SliderValue } from "@/registry/components/slider-control"

export default function Example() {
  const hint = useId()
  return (
    <Field className="max-w-sm">
      <FieldTitle>Brightness</FieldTitle>
      <Slider
        defaultValue={50}
        thumbLabels={["Brightness"]}
        aria-label="Brightness"
        aria-describedby={hint}
      >
        <SliderValue className="text-sm tabular-nums" />
      </Slider>
      <FieldDescription id={hint}>This field is optional.</FieldDescription>
    </Field>
  )
}
