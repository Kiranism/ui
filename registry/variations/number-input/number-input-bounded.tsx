/**
 * @title Number input with bounds
 * @description Constrain a single quantity to a minimum of zero and a maximum of ten.
 * @tags form, settings
 */
"use client"

import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
} from "@/registry/components/number-input"

export default function QuantityInput() {
  return (
    <NumberInput defaultValue={5} min={0} max={10} className="max-w-xs">
      <NumberInputGroup>
        <NumberInputDecrement aria-label="Decrease quantity" />
        <NumberInputControl aria-label="Number of guests" />
        <NumberInputIncrement aria-label="Increase quantity" />
      </NumberInputGroup>
    </NumberInput>
  )
}
