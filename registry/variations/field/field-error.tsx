/**
 * @title Field with a validation error
 * @description Show the invalid state and associate the error with the email input.
 * @tags form, controls
 */
"use client"

import { useId } from "react"
import { Field, FieldLabel, FieldError } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function Example() {
  const id = useId()
  const errorId = useId()
  return (
    <Field className="max-w-sm" data-invalid="true">
      <FieldLabel htmlFor={id}>Email</FieldLabel>
      <Input
        id={id}
        type="email"
        defaultValue="hello"
        aria-invalid="true"
        aria-describedby={errorId}
      />

      <FieldError
        id={errorId}
        errors={[{ message: "Please enter a valid email address." }]}
      />
    </Field>
  )
}
