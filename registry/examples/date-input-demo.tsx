"use client"

import { Field, FieldLabel } from "@/components/ui/field"
import { DateInput } from "@/registry/components/date-input"

export default function DateInputDemo() {
  return (
    <Field className="max-w-48">
      <FieldLabel id="start-date-label">Start date</FieldLabel>
      <DateInput
        aria-labelledby="start-date-label"
        locale="en-US"
        defaultValue="2026-11-02"
      />
    </Field>
  )
}
