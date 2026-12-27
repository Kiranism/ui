/**
 * @title Field with a number input
 * @description Scrub the quantity label or use step buttons and read the allowed range.
 * @tags form, controls
 */
"use client"

import { useId } from "react"
import { Field, FieldDescription } from "@/components/ui/field"
import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
  NumberInputScrubArea,
} from "@/registry/components/number-input"

export default function Example() {
  const hint = useId()
  return (
    <Field className="max-w-sm">
      <NumberInput defaultValue={1} min={1} max={100}>
        <NumberInputScrubArea className="w-fit text-sm font-medium">
          Quantity
        </NumberInputScrubArea>
        <NumberInputGroup>
          <NumberInputDecrement aria-label="Decrease quantity" />
          <NumberInputControl aria-label="Quantity" aria-describedby={hint} />
          <NumberInputIncrement aria-label="Increase quantity" />
        </NumberInputGroup>
      </NumberInput>
      <FieldDescription id={hint}>
        Choose a value between 1 and 100.
      </FieldDescription>
    </Field>
  )
}
