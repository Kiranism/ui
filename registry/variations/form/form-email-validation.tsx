/**
 * @title Email form with native validation
 * @description Validate an email field using browser constraints and show the error inline.
 * @tags form, validation
 */
"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function EmailValidationForm() {
  const id = React.useId()
  const errorId = `${id}-error`
  const [error, setError] = React.useState(false)
  const [saved, setSaved] = React.useState(false)

  return (
    <form
      className="grid w-full max-w-xs gap-3"
      onSubmit={(event) => {
        event.preventDefault()
        setError(false)
        setSaved(true)
      }}
    >
      <Field data-invalid={error || undefined}>
        <FieldLabel htmlFor={id}>Contact email</FieldLabel>
        <Input
          id={id}
          type="email"
          name="email"
          autoComplete="email"
          required
          placeholder="you@example.com"
          aria-invalid={error || undefined}
          aria-describedby={error ? errorId : undefined}
          onInvalid={() => setError(true)}
          onChange={(event) => {
            setSaved(false)
            if (event.currentTarget.validity.valid) setError(false)
          }}
        />
        {error && (
          <FieldError id={errorId}>Enter a valid email address.</FieldError>
        )}
      </Field>
      <Button type="submit" size="sm" className="justify-self-start">
        Save contact email
      </Button>
      {saved && (
        <p role="status" className="text-sm text-muted-foreground">
          Contact email saved.
        </p>
      )}
    </form>
  )
}
