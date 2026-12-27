/**
 * @title Required field
 * @description Mark a password as required and show its validation message on submit.
 * @tags form, controls
 */
"use client"

import { useId, useState } from "react"
import { Field, FieldLabel, FieldError } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function Example() {
  const id = useId()
  const errorId = useId()
  const [missing, setMissing] = useState(false)
  return (
    <Field className="max-w-sm" data-invalid={missing}>
      <FieldLabel htmlFor={id}>
        Password{" "}
        <span aria-hidden="true" className="text-destructive">
          *
        </span>
      </FieldLabel>
      <form
        className="grid gap-2"
        onSubmit={(event) => {
          event.preventDefault()
          setMissing(false)
        }}
      >
        <Input
          id={id}
          type="password"
          placeholder="Enter password"
          required
          aria-invalid={missing || undefined}
          aria-describedby={missing ? errorId : undefined}
          onInvalid={() => setMissing(true)}
          onChange={(event) => {
            if (event.currentTarget.value) setMissing(false)
          }}
        />
        <Button type="submit">Continue</Button>
      </form>

      <FieldError
        id={errorId}
        errors={missing ? [{ message: "Please fill out this field." }] : []}
      />
    </Field>
  )
}
