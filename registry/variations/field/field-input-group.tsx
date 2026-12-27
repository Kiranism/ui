/**
 * @title Field with an input action
 * @description Submit a subscription from inside the email field and clear validation when it is corrected.
 * @tags form, controls
 */
"use client"

import { useId, useState } from "react"
import { Field, FieldLabel } from "@/components/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/registry/components/input-group-control"
import { ArrowRightIcon } from "lucide-react"
import { FieldError } from "@/components/ui/field"

export default function Example() {
  const id = useId()
  const errorId = useId()
  const [error, setError] = useState(false)
  const [sent, setSent] = useState("")
  return (
    <Field className="max-w-sm" data-invalid={error}>
      <FieldLabel htmlFor={id}>Subscribe</FieldLabel>
      <form
        onSubmit={(event) => {
          event.preventDefault()
          setError(false)
          setSent(String(new FormData(event.currentTarget).get("email")))
        }}
      >
        <InputGroup>
          <InputGroupInput
            id={id}
            name="email"
            type="email"
            required
            placeholder="Your email address"
            aria-invalid={error || undefined}
            aria-describedby={error ? errorId : undefined}
            onInvalid={() => setError(true)}
            onChange={(event) => {
              if (event.currentTarget.validity.valid) setError(false)
            }}
          />
          <InputGroupAddon align="inline-end">
            <InputGroupButton
              aria-label="Subscribe"
              type="submit"
              size="icon-xs"
            >
              <ArrowRightIcon aria-hidden="true" />
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
        <FieldError
          id={errorId}
          errors={
            error ? [{ message: "Please enter a valid email address." }] : []
          }
        />
        <output className="text-xs text-muted-foreground">
          {sent && `Subscribed: ${sent}`}
        </output>
      </form>
    </Field>
  )
}
