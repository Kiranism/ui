/**
 * @title Field with live validity
 * @description Inspect the browser’s validation state as the email changes.
 * @tags form, controls
 */
"use client"

import { useId, useState } from "react"
import { Field, FieldLabel } from "@ui-sdk/react/field"
import { Input } from "@/components/ui/input"

export default function Example() {
  const validityId = useId()
  const [validity, setValidity] = useState({
    valid: false,
    typeMismatch: false,
    valueMissing: true,
    message: "",
  })
  return (
    <Field className="grid w-full max-w-sm gap-2" invalid={!validity.valid}>
      <FieldLabel className="text-sm font-medium">Email</FieldLabel>
      <Input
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
