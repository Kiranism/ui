"use client"

import { Field, FieldLabel } from "@/components/ui/field"
import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
} from "@/registry/components/number-input"

export default function NumberInputDemo() {
  return (
    <Field className="w-full max-w-48">
      <FieldLabel htmlFor="seats-demo">Seats</FieldLabel>
      <NumberInput name="seats" defaultValue={5} min={1} max={50}>
        <NumberInputGroup>
          <NumberInputDecrement aria-label="Decrease seats" />
          <NumberInputControl id="seats-demo" className="text-center" />
          <NumberInputIncrement aria-label="Increase seats" />
        </NumberInputGroup>
      </NumberInput>
    </Field>
  )
}
