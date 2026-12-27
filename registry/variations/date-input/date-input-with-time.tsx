/**
 * @title Date and time
 * @description Down to the minute, for scheduling a post or a report.
 * @tags form, scheduling
 */
"use client"

import * as React from "react"

import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { DateInput } from "@/registry/components/date-input"

const format = new Intl.DateTimeFormat("en-US", {
  dateStyle: "full",
  timeStyle: "short",
})

export default function DateInputWithTime() {
  const [value, setValue] = React.useState<string | null>("2026-12-14T09:00")

  return (
    <Field className="max-w-64">
      <FieldLabel id="publish-at-label">Publish at</FieldLabel>
      <DateInput
        aria-labelledby="publish-at-label"
        aria-describedby="publish-at-description"
        locale="en-US"
        granularity="minute"
        value={value}
        onValueChange={setValue}
      />
      <FieldDescription id="publish-at-description">
        {value ? format.format(new Date(value)) : "Fill in every part"}
      </FieldDescription>
    </Field>
  )
}
