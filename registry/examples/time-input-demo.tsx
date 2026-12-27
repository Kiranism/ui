"use client"

import { Field, FieldLabel } from "@/components/ui/field"
import { TimeInput } from "@/registry/components/time-input"

export default function TimeInputDemo() {
  return (
    <Field className="max-w-36">
      <FieldLabel id="meeting-time-label">Meeting time</FieldLabel>
      <TimeInput
        aria-labelledby="meeting-time-label"
        locale="en-US"
        defaultValue="09:30"
      />
    </Field>
  )
}
