/**
 * @title Date with icon
 * @description A calendar icon in front of the parts.
 * @tags form
 */
"use client"

import { CalendarIcon } from "lucide-react"

import { Field, FieldLabel } from "@/components/ui/field"
import { DateInput, DateInputSegment } from "@/registry/components/date-input"

export default function DateInputWithIcon() {
  return (
    <Field className="max-w-52">
      <FieldLabel id="invoice-date-label">Invoice date</FieldLabel>
      <DateInput
        aria-labelledby="invoice-date-label"
        locale="en-US"
        defaultValue="2026-12-01"
      >
        {({ segments }) => (
          <>
            <CalendarIcon
              aria-hidden="true"
              className="me-1.5 size-4 shrink-0 text-muted-foreground"
            />
            {segments.map((segment) => (
              <DateInputSegment key={segment.key} segment={segment} />
            ))}
          </>
        )}
      </DateInput>
    </Field>
  )
}
