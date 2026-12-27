/**
 * @title Disabled field
 * @description Show an unavailable email input with its explanation.
 * @tags form, controls
 */
"use client"

import { useId } from "react"
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function Example() {
  const id = useId()
  const hintId = useId()

  return (
    <Field className="max-w-sm" data-disabled="true">
      <FieldLabel htmlFor={id}>Email</FieldLabel>
      <Input
        id={id}
        aria-describedby={hintId}
        type="email"
        placeholder="Enter your email"
        disabled
      />
      <FieldDescription id={hintId}>
        Only an administrator can update this email.
      </FieldDescription>
    </Field>
  )
}
