/**
 * @title Currency amount
 * @description Shows and reads money in the currency's format; the value stays a number.
 * @tags form, money, billing
 */
"use client"

import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import {
  NumberInput,
  NumberInputControl,
  NumberInputGroup,
} from "@/registry/components/number-input"

export default function NumberInputCurrency() {
  return (
    <Field className="w-full max-w-56">
      <FieldLabel htmlFor="monthly-budget">Monthly budget</FieldLabel>
      <NumberInput
        name="budget"
        defaultValue={2500}
        min={0}
        step={0.01}
        largeStep={100}
        locale="en-US"
        format={{ style: "currency", currency: "USD" }}
      >
        <NumberInputGroup>
          <NumberInputControl id="monthly-budget" />
        </NumberInputGroup>
      </NumberInput>
      <FieldDescription>
        Shift with an arrow key moves by $100.
      </FieldDescription>
    </Field>
  )
}
