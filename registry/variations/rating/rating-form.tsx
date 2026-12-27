/**
 * @title In a form
 * @description Required, clearable with a second press, and submitted by name.
 * @tags form, validation
 */
"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Rating } from "@/registry/components/rating"

export default function RatingForm() {
  const [submitted, setSubmitted] = React.useState<string | null>(null)

  return (
    <form
      className="flex w-full max-w-xs flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        setSubmitted(String(data.get("score")))
      }}
    >
      <Field>
        <FieldLabel id="ticket-score-label">Rate this ticket</FieldLabel>
        <Rating
          aria-labelledby="ticket-score-label"
          aria-describedby="ticket-score-hint"
          name="score"
          required
          deselectable
        />
        <FieldDescription id="ticket-score-hint">
          Press the chosen star again to clear it.
        </FieldDescription>
      </Field>
      <div className="flex items-center gap-3">
        <Button type="submit" size="sm">
          Send rating
        </Button>
        <span aria-live="polite" className="text-sm text-muted-foreground">
          {submitted ? `Sent score=${submitted}` : ""}
        </span>
      </div>
    </form>
  )
}
