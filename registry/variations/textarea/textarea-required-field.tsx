/**
 * @title Required textarea with inline validation
 * @description Show the required marker and an inline error when a blank report is submitted.
 * @tags form, validation
 */
"use client"

import { Textarea } from "@/registry/components/ui-sdk-textarea"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"

export default function RequiredReportDetails() {
  const [invalid, setInvalid] = React.useState(false)
  const [saved, setSaved] = React.useState(false)
  const id = React.useId()
  const error = `${id}-error`

  return (
    <form
      className="grid w-full max-w-sm gap-3"
      onSubmit={(event) => {
        event.preventDefault()
        const message = String(
          new FormData(event.currentTarget).get("details")
        ).trim()
        setInvalid(!message)
        setSaved(!!message)
      }}
    >
      <Field data-invalid={invalid || undefined}>
        <FieldLabel htmlFor={id}>
          Report details{" "}
          <span aria-hidden="true" className="text-destructive">
            *
          </span>
        </FieldLabel>
        <Textarea
          id={id}
          name="details"
          required
          aria-invalid={invalid || undefined}
          aria-describedby={invalid ? error : undefined}
          onInvalid={() => setInvalid(true)}
          onChange={(event) => {
            setSaved(false)
            if (event.currentTarget.value.trim()) setInvalid(false)
          }}
        />
        {invalid && (
          <FieldError id={error}>Enter details about the report.</FieldError>
        )}
      </Field>
      <Button type="submit" className="justify-self-start">
        Save report details
      </Button>
      {saved && (
        <p role="status" className="text-sm text-muted-foreground">
          Report details saved.
        </p>
      )}
    </form>
  )
}
