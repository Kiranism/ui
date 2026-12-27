/**
 * @title Field with a textarea
 * @description Associate a bio textarea with its label and a 500-character limit.
 * @tags form, controls
 */
"use client"

import { useId } from "react"
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field"
import { Textarea } from "@/registry/components/ui-sdk-textarea"

export default function Example() {
  const id = useId()
  const hintId = useId()

  return (
    <Field className="max-w-sm">
      <FieldLabel htmlFor={id}>Bio</FieldLabel>
      <Textarea
        id={id}
        aria-describedby={hintId}
        maxLength={500}
        placeholder="Tell us about yourself…"
      />
      <FieldDescription id={hintId}>
        Write a short bio. Maximum 500 characters.
      </FieldDescription>
    </Field>
  )
}
