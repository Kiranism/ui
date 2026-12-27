/**
 * @title Number input in a form
 * @description Save the submitted quantity and restrict the field to a valid booking range.
 * @tags form, validation
 */
"use client"

import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
} from "@/registry/components/number-input"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { FieldError } from "@/components/ui/field"

export default function BookingQuantityForm() {
  const id = React.useId()
  const errorId = `${id}-error`
  const [saved, setSaved] = React.useState<number | null>(null)
  const [invalid, setInvalid] = React.useState(false)

  return (
    <form
      className="grid w-full max-w-xs gap-3"
      noValidate
      onSubmit={(event) => {
        event.preventDefault()
        const value = Number(new FormData(event.currentTarget).get("quantity"))
        const valid = Number.isInteger(value) && value >= 1 && value <= 100
        setInvalid(!valid)
        if (valid) setSaved(value)
      }}
    >
      <NumberInput
        name="quantity"
        min={1}
        max={100}
        defaultValue={1}
        required
        onValueChange={(value) => {
          if (
            value !== null &&
            Number.isInteger(value) &&
            value >= 1 &&
            value <= 100
          )
            setInvalid(false)
        }}
      >
        <label htmlFor={id} className="text-sm font-medium">
          People in booking
        </label>
        <NumberInputGroup>
          <NumberInputDecrement aria-label="Remove one person" />
          <NumberInputControl
            id={id}
            aria-invalid={invalid || undefined}
            aria-describedby={invalid ? errorId : undefined}
          />
          <NumberInputIncrement aria-label="Add one person" />
        </NumberInputGroup>
      </NumberInput>
      {invalid && (
        <FieldError id={errorId}>
          Enter a whole number from 1 to 100.
        </FieldError>
      )}
      <Button type="submit" size="sm" className="justify-self-start">
        Save booking quantity
      </Button>
      {saved !== null && (
        <p role="status" className="text-sm text-muted-foreground">
          Saved quantity: {saved}
        </p>
      )}
    </form>
  )
}
