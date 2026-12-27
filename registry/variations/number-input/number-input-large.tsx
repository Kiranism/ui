/**
 * @title Large number input
 * @description Give the field and step buttons larger targets.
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
      <NumberInputGroup className="h-11 [&>button]:w-10 [&>input]:text-lg">
        <NumberInputDecrement aria-label="Decrease quantity" />
        <NumberInputControl aria-label="Order quantity" />
        <NumberInputIncrement aria-label="Increase quantity" />
      </NumberInputGroup>
    </NumberInput>
  )
}
