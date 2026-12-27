/**
 * @title Compact number input
 * @description Use a smaller control and step buttons for a dense settings layout.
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
    <NumberInput defaultValue={2} className="max-w-xs">
      <NumberInputGroup className="h-7 [&>button]:w-7 [&>input]:text-xs">
        <NumberInputDecrement aria-label="Decrease quantity" />
        <NumberInputControl aria-label="Number of copies" />
        <NumberInputIncrement aria-label="Increase quantity" />
      </NumberInputGroup>
    </NumberInput>
  )
}
