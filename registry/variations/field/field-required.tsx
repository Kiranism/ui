/**
 * @title Required field
 * @description Mark a password as required and show its validation message on submit.
 * @tags form, controls
 */
"use client"

import { Field, FieldLabel, FieldError } from "@ui-sdk/react/field"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function Example() {
  return (
    <Field className="grid w-full max-w-sm gap-2">
      <FieldLabel className="text-sm font-medium">
        Password{" "}
        <span aria-hidden="true" className="text-destructive">
          *
        </span>
      </FieldLabel>
      <form
        className="grid gap-2"
        onSubmit={(event) => {
          event.preventDefault()
        }}
      >
        <Input type="password" placeholder="Enter password" required />
        <Button type="submit">Continue</Button>
      </form>

      <FieldError role="alert" className="text-sm text-destructive">
        Please fill out this field.
      </FieldError>
    </Field>
  )
}
