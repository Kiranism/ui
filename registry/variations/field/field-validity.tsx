/**
 * @title Field with live validity
 * @description Inspect the browser’s validation state as the email changes.
 * @tags form, controls
 */
"use client"

import { useId, useState } from "react"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function Example() {
  const id = useId()
  const validityId = useId()
  const [validity, setValidity] = useState({
    valid: false,
    typeMismatch: false,
    valueMissing: true,
    message: "",
  })
  return (
    <Field className="max-w-sm" data-invalid={!validity.valid}>
      <FieldLabel htmlFor={id}>Email</FieldLabel>
      <Input
        id={id}
        placeholder="Enter your email"
        required
        type="email"
        aria-invalid={!validity.valid}
        aria-describedby={validityId}
        onChange={(event) => {
          const { valid, typeMismatch, valueMissing } =
            event.currentTarget.validity
          setValidity({
            valid,
            typeMismatch,
            valueMissing,
            message: event.currentTarget.validationMessage,
          })
        }}
      />
      <output
        id={validityId}
        className="block rounded-md bg-muted p-2 font-mono text-xs whitespace-pre-wrap"
        aria-live="polite"
      >
        {JSON.stringify(validity, null, 2)}
      </output>
    </Field>
  )
}
