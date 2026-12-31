/**
 * @title Field with a number input
 * @description Scrub the quantity label or use step buttons and read the allowed range.
 * @tags form, controls
 */
"use client"

import { Field, FieldDescription } from "@ui-sdk/react/field"
import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
  NumberInputScrubArea,
} from "@/registry/components/number-input"

export default function Example() {
  return (
    <Field className="grid w-full max-w-sm gap-2">
      <NumberInput defaultValue={1} min={1} max={100}>
        <NumberInputScrubArea className="w-fit text-sm font-medium">
          Quantity
        </NumberInputScrubArea>
        <NumberInputGroup>
          <NumberInputDecrement aria-label="Decrease quantity" />
          <NumberInputControl aria-label="Quantity" />
          <NumberInputIncrement aria-label="Increase quantity" />
        </NumberInputGroup>
      </NumberInput>
      <FieldDescription className="text-sm text-muted-foreground">
        Order up to 100 units at a time.
      </FieldDescription>
    </Field>
  )
}
