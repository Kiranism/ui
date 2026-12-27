/**
 * @title Date range
 * @description Two dates for a billing period, the end kept after the start.
 * @tags form, filter, validation
 */
"use client"

import * as React from "react"

import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { DateInput } from "@/registry/components/date-input"

export default function DateInputRange() {
  const [start, setStart] = React.useState<string | null>("2026-12-01")
  const [end, setEnd] = React.useState<string | null>("2026-12-31")
  const invalid = Boolean(start && end && end < start)

  return (
    <FieldGroup className="w-full max-w-sm">
      <div className="grid grid-cols-2 gap-3">
        <Field>
          <FieldLabel id="period-start-label">From</FieldLabel>
          <DateInput
            aria-labelledby="period-start-label"
            locale="en-US"
            value={start}
            onValueChange={setStart}
          />
        </Field>
        <Field data-invalid={invalid || undefined}>
          <FieldLabel id="period-end-label">To</FieldLabel>
          <DateInput
            aria-labelledby="period-end-label"
            aria-invalid={invalid || undefined}
            aria-describedby={invalid ? "period-error" : undefined}
            locale="en-US"
            min={start ?? undefined}
            value={end}
            onValueChange={setEnd}
          />
        </Field>
      </div>
      {invalid && (
        <FieldError
          id="period-error"
          errors={[{ message: "The end date is before the start date" }]}
        />
      )}
    </FieldGroup>
  )
}
