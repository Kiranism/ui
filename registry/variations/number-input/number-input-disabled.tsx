/**
 * @title Disabled number input
 * @description Show a fixed numeric value with disabled editing and steppers.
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
    <NumberInput defaultValue={42} disabled className="max-w-xs">
      <NumberInputGroup>
        <NumberInputDecrement aria-label="Decrease quantity" />
        <NumberInputControl aria-label="Managed quota" />
        <NumberInputIncrement aria-label="Increase quantity" />
      </NumberInputGroup>
    </NumberInput>
  )
}
