/**
 * @title Percentage
 * @description A percent field with steppers; 15% is the value 0.15.
 * @tags form, billing
 */
"use client"

import { Field, FieldLabel } from "@/components/ui/field"
import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
} from "@/registry/components/number-input"

export default function NumberInputPercent() {
  return (
    <Field className="w-full max-w-48">
      <FieldLabel htmlFor="discount">Discount</FieldLabel>
      <NumberInput
        name="discount"
        defaultValue={0.15}
        min={0}
        max={1}
        step={0.05}
        locale="en-US"
        format={{ style: "percent" }}
      >
        <NumberInputGroup>
          <NumberInputDecrement aria-label="Decrease discount" />
          <NumberInputControl id="discount" className="text-center" />
          <NumberInputIncrement aria-label="Increase discount" />
        </NumberInputGroup>
      </NumberInput>
    </Field>
  )
}
