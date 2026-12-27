/**
 * @title Form with submission errors
 * @description Display per-field errors returned by an asynchronous validation step and allow corrections.
 * @tags form, validation
 */
"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

type ProfileErrors = Partial<Record<"name" | "age", string>>

async function validateProfile(data: FormData): Promise<ProfileErrors> {
  // Stand-in for the validation response from a consuming app.
  await new Promise((resolve) => window.setTimeout(resolve, 250))
  const errors: ProfileErrors = {}
  const name = String(data.get("name") ?? "").trim()
  const age = Number(data.get("age"))
  if (!name) errors.name = "Enter a name."
  if (!Number.isInteger(age) || age < 1)
    errors.age = "Enter a positive whole number."
  return errors
}

const fields = [
  { name: "name", label: "Name", inputMode: "text", autoComplete: "name" },
  { name: "age", label: "Age", inputMode: "numeric", autoComplete: "off" },
] as const

export default function FormWithResponseErrors() {
  const id = React.useId()
  const [errors, setErrors] = React.useState<ProfileErrors>({})
  const [pending, setPending] = React.useState(false)
  const [saved, setSaved] = React.useState(false)

  return (
    <form
      className="grid w-full max-w-xs gap-3"
      noValidate
      aria-busy={pending || undefined}
      onSubmit={async (event) => {
        event.preventDefault()
        if (pending) return
        const data = new FormData(event.currentTarget)
        setSaved(false)
        setPending(true)
        try {
          const result = await validateProfile(data)
          setErrors(result)
          setSaved(Object.keys(result).length === 0)
        } finally {
          setPending(false)
        }
      }}
    >
      {fields.map(({ name, label, inputMode, autoComplete }) => {
        const inputId = `${id}-${name}`
        const error = errors[name]
        const errorId = `${inputId}-error`

        return (
          <Field key={name} data-invalid={!!error || undefined}>
            <FieldLabel htmlFor={inputId}>{label}</FieldLabel>
            <Input
              id={inputId}
              name={name}
              required
              readOnly={pending}
              inputMode={inputMode}
              autoComplete={autoComplete}
              aria-invalid={!!error || undefined}
              aria-describedby={error ? errorId : undefined}
              onChange={() => {
                setSaved(false)
                if (error)
                  setErrors((current) => ({ ...current, [name]: undefined }))
              }}
            />
            {error && <FieldError id={errorId}>{error}</FieldError>}
          </Field>
        )
      })}
      <Button
        type="submit"
        size="sm"
        disabled={pending}
        className="justify-self-start"
      >
        {pending ? "Validating…" : "Save profile"}
      </Button>
      {saved && (
        <p role="status" className="text-sm text-muted-foreground">
          Profile saved.
        </p>
      )}
    </form>
  )
}
