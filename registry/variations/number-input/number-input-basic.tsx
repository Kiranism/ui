/**
 * @title Basic number input
 * @description Change a number with the field or its adjacent step buttons.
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
    <NumberInput defaultValue={0} className="max-w-xs">
      <NumberInputGroup>
        <NumberInputDecrement aria-label="Decrease quantity" />
        <NumberInputControl aria-label="Number of seats" />
        <NumberInputIncrement aria-label="Increase quantity" />
      </NumberInputGroup>
    </NumberInput>
  )
}
