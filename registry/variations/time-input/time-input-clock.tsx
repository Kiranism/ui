/**
 * @title 12 and 24 hour
 * @description Force a clock with hourCycle; the value is always 24-hour.
 * @tags form, i18n
 */
"use client"

import * as React from "react"

import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { TimeInput } from "@/registry/components/time-input"

export default function TimeInputClock() {
  const [value, setValue] = React.useState<string | null>("14:30")

  return (
    <FieldGroup className="w-full max-w-xs">
      <div className="grid grid-cols-2 gap-3">
        <Field>
          <FieldLabel id="time-12-label">12 hour</FieldLabel>
          <TimeInput
            aria-labelledby="time-12-label"
            locale="en-US"
            hourCycle={12}
            value={value}
            onValueChange={setValue}
          />
        </Field>
        <Field>
          <FieldLabel id="time-24-label">24 hour</FieldLabel>
          <TimeInput
            aria-labelledby="time-24-label"
            locale="en-US"
            hourCycle={24}
            value={value}
            onValueChange={setValue}
          />
        </Field>
      </div>
      <p className="text-sm text-muted-foreground">
        Value{" "}
        <span className="font-mono text-foreground">{value ?? "null"}</span>
      </p>
    </FieldGroup>
  )
}
