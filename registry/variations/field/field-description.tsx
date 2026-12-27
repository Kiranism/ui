/**
 * @title Field with a description
 * @description Associate a profile visibility hint with the name input.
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
    <Field className="max-w-sm">
      <FieldLabel htmlFor={id}>Name</FieldLabel>
      <Input id={id} aria-describedby={hintId} placeholder="Enter your name" />
      <FieldDescription id={hintId}>Visible on your profile.</FieldDescription>
    </Field>
  )
}
