/**
 * @title Group with two number inputs
 * @description Enter lower and upper bounds in two joined number fields.
 * @tags form, controls
 */
"use client"

import { useId } from "react"
import { ButtonGroup } from "@/components/ui/button-group"
import {
  NumberInput,
  NumberInputControl,
  NumberInputGroup,
} from "@/registry/components/number-input"

export default function Example() {
  const label = useId()
  return (
    <div className="grid gap-2">
      <span id={label} className="text-sm font-medium">
        Range
      </span>
      <ButtonGroup aria-labelledby={label}>
        <NumberInput className="w-24">
          <NumberInputGroup className="rounded-e-none">
            <NumberInputControl aria-label="Minimum value" placeholder="From" />
          </NumberInputGroup>
        </NumberInput>
        <NumberInput className="w-24">
          <NumberInputGroup className="rounded-s-none border-s-0">
            <NumberInputControl aria-label="Maximum value" placeholder="To" />
          </NumberInputGroup>
        </NumberInput>
      </ButtonGroup>
    </div>
  )
}
