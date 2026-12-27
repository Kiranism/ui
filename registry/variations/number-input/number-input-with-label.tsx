/**
 * @title Number input with a visible label
 * @description Place a visible label above a number field and connect it to the control.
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

import { useId } from "react"

export default function LabeledNumberInput() {
  const id = useId()
  return (
    <NumberInput defaultValue={1} className="max-w-xs">
      <label htmlFor={id} className="text-sm font-medium">
        Number of reviewers
      </label>
      <NumberInputGroup>
        <NumberInputDecrement aria-label="Decrease reviewers" />
        <NumberInputControl id={id} />
        <NumberInputIncrement aria-label="Increase reviewers" />
      </NumberInputGroup>
    </NumberInput>
  )
}
