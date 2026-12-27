/**
 * @title Quantity stepper
 * @description Round minus and plus buttons around the count, for carts and seats.
 * @tags form, commerce
 */
"use client"

import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
} from "@/registry/components/number-input"

export default function NumberInputQuantity() {
  return (
    <NumberInput defaultValue={1} min={1} max={99} className="w-fit">
      <NumberInputGroup className="h-9 gap-1 rounded-full border-0 bg-muted p-1 focus-within:ring-0 dark:bg-muted">
        <NumberInputDecrement
          aria-label="Decrease quantity"
          className="size-7 rounded-full border-0 bg-background shadow-xs"
        />
        <NumberInputControl
          aria-label="Quantity"
          className="w-10 rounded-md px-0 text-center font-medium focus-visible:ring-2 focus-visible:ring-ring/50"
        />
        <NumberInputIncrement
          aria-label="Increase quantity"
          className="size-7 rounded-full border-0 bg-background shadow-xs"
        />
      </NumberInputGroup>
    </NumberInput>
  )
}
