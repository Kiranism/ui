/**
 * @title Opening hours
 * @description A from and to time, with closing kept after opening.
 * @tags form, settings, validation
 */
"use client"

import * as React from "react"

import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { TimeInput } from "@/registry/components/time-input"

export default function TimeInputRange() {
  const [open, setOpen] = React.useState<string | null>("09:00")
  const [close, setClose] = React.useState<string | null>("17:30")
  const invalid = Boolean(open && close && close <= open)

  return (
    <FieldGroup className="w-full max-w-xs">
      <div className="grid grid-cols-2 gap-3">
        <Field>
          <FieldLabel id="opens-label">Opens</FieldLabel>
          <TimeInput
            aria-labelledby="opens-label"
            locale="en-US"
            value={open}
            onValueChange={setOpen}
          />
        </Field>
        <Field data-invalid={invalid || undefined}>
          <FieldLabel id="closes-label">Closes</FieldLabel>
          <TimeInput
            aria-labelledby="closes-label"
            aria-invalid={invalid || undefined}
            aria-describedby={invalid ? "hours-error" : undefined}
            locale="en-US"
            value={close}
            onValueChange={setClose}
          />
        </Field>
      </div>
      {invalid && (
        <FieldError
          id="hours-error"
          errors={[{ message: "Closing time is before opening time" }]}
        />
      )}
    </FieldGroup>
  )
}
