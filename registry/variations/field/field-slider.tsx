/**
 * @title Field with a slider
 * @description Label the slider and announce the optional setting and its value.
 * @tags form, controls
 */
"use client"

import { Field, FieldLabel, FieldDescription } from "@ui-sdk/react/field"
import { Slider, SliderValue } from "@/registry/components/slider-control"

export default function Example() {
  return (
    <Field className="grid w-full max-w-sm gap-2">
      <FieldLabel className="text-sm font-medium">Brightness</FieldLabel>
      <Slider
        defaultValue={50}
        thumbLabels={["Brightness"]}
        aria-label="Brightness"
      >
        <SliderValue className="text-sm tabular-nums" />
      </Slider>
      <FieldDescription className="text-sm text-muted-foreground">
        This field is optional.
      </FieldDescription>
    </Field>
  )
}
