/**
 * @title Min and max range
 * @description Two number fields for a range filter; each keeps the other in bounds.
 * @tags form, filter, money
 */
"use client"

import * as React from "react"

import {
  NumberInput,
  NumberInputControl,
  NumberInputGroup,
} from "@/registry/components/number-input"

const money = {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
} as const

export default function NumberInputRange() {
  const [min, setMin] = React.useState<number | null>(50)
  const [max, setMax] = React.useState<number | null>(500)

  return (
    <fieldset className="flex w-full max-w-xs flex-col gap-2">
      <legend className="mb-2 text-sm font-medium">Price</legend>
      <div className="flex items-center gap-2">
        <NumberInput
          value={min}
          onValueChange={setMin}
          min={0}
          max={max ?? undefined}
          step={10}
          locale="en-US"
          format={money}
        >
          <NumberInputGroup>
            <NumberInputControl aria-label="Minimum price" placeholder="Min" />
          </NumberInputGroup>
        </NumberInput>
        <span aria-hidden="true" className="text-muted-foreground">
          to
        </span>
        <NumberInput
          value={max}
          onValueChange={setMax}
          min={min ?? 0}
          step={10}
          locale="en-US"
          format={money}
        >
          <NumberInputGroup>
            <NumberInputControl aria-label="Maximum price" placeholder="Max" />
          </NumberInputGroup>
        </NumberInput>
      </div>
    </fieldset>
  )
}
