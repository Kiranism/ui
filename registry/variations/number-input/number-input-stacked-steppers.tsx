/**
 * @title Number with stacked steppers
 * @description Up and down chevrons stacked at the end, like a native spinner.
 * @tags form
 */
"use client"

import { ChevronDownIcon, ChevronUpIcon } from "lucide-react"

import { Field, FieldLabel } from "@/components/ui/field"
import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
} from "@/registry/components/number-input"

export default function NumberInputStackedSteppers() {
  return (
    <Field className="w-full max-w-48">
      <FieldLabel htmlFor="retries">Retries</FieldLabel>
      <NumberInput defaultValue={3} min={0} max={10}>
        <NumberInputGroup>
          <NumberInputControl id="retries" />
          <div className="flex h-full flex-col border-s border-input">
            <NumberInputIncrement
              aria-label="Increase retries"
              className="h-1/2 w-6 border-s-0 [&_svg]:size-3"
            >
              <ChevronUpIcon aria-hidden="true" />
            </NumberInputIncrement>
            <NumberInputDecrement
              aria-label="Decrease retries"
              className="h-1/2 w-6 border-e-0 border-t [&_svg]:size-3"
            >
              <ChevronDownIcon aria-hidden="true" />
            </NumberInputDecrement>
          </div>
        </NumberInputGroup>
      </NumberInput>
    </Field>
  )
}
