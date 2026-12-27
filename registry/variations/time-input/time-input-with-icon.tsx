/**
 * @title Time with icon and seconds
 * @description A clock icon and seconds, for logs and cron-style settings.
 * @tags form, settings
 */
"use client"

import { ClockIcon } from "lucide-react"

import { Field, FieldLabel } from "@/components/ui/field"
import { TimeInput, TimeInputSegment } from "@/registry/components/time-input"

export default function TimeInputWithIcon() {
  return (
    <Field className="max-w-44">
      <FieldLabel id="backup-time-label">Daily backup</FieldLabel>
      <TimeInput
        aria-labelledby="backup-time-label"
        locale="en-GB"
        granularity="second"
        defaultValue="02:15:00"
      >
        {({ segments }) => (
          <>
            <ClockIcon
              aria-hidden="true"
              className="me-1.5 size-4 shrink-0 text-muted-foreground"
            />
            {segments.map((segment) => (
              <TimeInputSegment key={segment.key} segment={segment} />
            ))}
          </>
        )}
      </TimeInput>
    </Field>
  )
}
