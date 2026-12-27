/**
 * @title Slider with label and value
 * @description Show the current opacity next to the label.
 * @tags slider, range, controls
 */
"use client"

import { Field } from "@/components/ui/field"
import { Slider, SliderValue } from "@/registry/components/slider-control"

export default function Particle() {
  return (
    <Field>
      <Slider thumbLabels={["Opacity"]} defaultValue={50}>
        <div className="mb-2 flex items-center justify-between gap-1">
          <span className="text-sm font-medium">Opacity</span>
          <SliderValue />
        </div>
      </Slider>
    </Field>
  )
}
