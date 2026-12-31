/**
 * @title Field with a validation error
 * @description Show the invalid state and associate the error with the email input.
 * @tags form, controls
 */
"use client"

import { Field, FieldLabel, FieldError } from "@ui-sdk/react/field"
import { Input } from "@/components/ui/input"

export default function Example() {
  return (
    <Field className="grid w-full max-w-sm gap-2" invalid>
      <FieldLabel className="text-sm font-medium">Email</FieldLabel>
      <Input type="email" defaultValue="hello" />

      <FieldError role="alert" className="text-sm text-destructive" match>
        Please enter a valid email address.
      </FieldError>
    </Field>
  )
}
