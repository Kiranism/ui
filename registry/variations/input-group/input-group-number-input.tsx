/**
 * @title Input group with a number input
 * @description Compose a numeric input with visible euro prefix and suffix.
 * @tags form, controls
 */
"use client"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
} from "@/registry/components/input-group-control"
import {
  NumberInput,
  NumberInputControl,
  NumberInputGroup,
} from "@/registry/components/number-input"

export default function Example() {
  return (
    <InputGroup className="max-w-xs">
      <InputGroupAddon>
        <InputGroupText>€</InputGroupText>
      </InputGroupAddon>
      <NumberInput defaultValue={10} className="min-w-0 flex-1">
        <NumberInputGroup className="border-0 bg-transparent shadow-none ring-0 focus-within:ring-0 dark:bg-transparent">
          <NumberInputControl
            aria-label="Amount in euros"
            data-slot="input-group-control"
          />
        </NumberInputGroup>
      </NumberInput>
      <InputGroupAddon align="inline-end">
        <InputGroupText>EUR</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
  )
}
