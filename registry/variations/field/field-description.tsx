/**
 * @title Field with a description
 * @description Associate a profile visibility hint with the name input.
 * @tags form, controls
 */
"use client"

import { Field, FieldLabel, FieldDescription } from "@ui-sdk/react/field"
import { Input } from "@/components/ui/input"

export default function Example() {
  return (
    <Field className="grid w-full max-w-sm gap-2">
      <FieldLabel className="text-sm font-medium">Name</FieldLabel>
      <Input placeholder="Enter your name" />
      <FieldDescription className="text-sm text-muted-foreground">
        Visible on your profile.
      </FieldDescription>
    </Field>
  )
}
