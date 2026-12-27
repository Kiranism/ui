/**
 * @title Pill-shaped number input
 * @description Wrap a numeric field and its step buttons in a rounded pill.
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
    <NumberInput defaultValue={1} className="max-w-xs">
      <NumberInputGroup className="rounded-full">
        <NumberInputDecrement aria-label="Decrease quantity" />
        <NumberInputControl aria-label="Number of items" />
        <NumberInputIncrement aria-label="Increase quantity" />
      </NumberInputGroup>
    </NumberInput>
  )
}
