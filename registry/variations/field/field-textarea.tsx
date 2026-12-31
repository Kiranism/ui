/**
 * @title Field with a textarea
 * @description Associate a bio textarea with its label and a 500-character limit.
 * @tags form, controls
 */
"use client"

import { Field, FieldLabel, FieldDescription } from "@ui-sdk/react/field"
import { Textarea } from "@/registry/components/ui-sdk-textarea"

export default function Example() {
  return (
    <Field className="grid w-full max-w-sm gap-2">
      <FieldLabel className="text-sm font-medium">Bio</FieldLabel>
      <Textarea maxLength={500} placeholder="What are you working on?" />
      <FieldDescription className="text-sm text-muted-foreground">
        Your profile shows up to 500 characters.
      </FieldDescription>
    </Field>
  )
}
