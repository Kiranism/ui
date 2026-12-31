/**
 * @title Field with an input action
 * @description Submit a subscription from inside the email field and clear validation when it is corrected.
 * @tags form, controls
 */
"use client"

import { useState } from "react"
import { Field, FieldLabel, FieldError } from "@ui-sdk/react/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/registry/components/input-group-control"
import { ArrowRightIcon } from "lucide-react"

export default function Example() {
  const [sent, setSent] = useState("")
  return (
    <Field className="grid w-full max-w-sm gap-2">
      <FieldLabel className="text-sm font-medium">Subscribe</FieldLabel>
      <form
        onSubmit={(event) => {
          event.preventDefault()
          setSent(String(new FormData(event.currentTarget).get("email")))
        }}
      >
        <InputGroup>
          <InputGroupInput
            name="email"
            type="email"
            required
            placeholder="Your email address"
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
        <FieldError role="alert" className="text-sm text-destructive">
          Please enter a valid email address.
        </FieldError>
        <output className="text-xs text-muted-foreground">
          {sent && `Subscribed: ${sent}`}
        </output>
      </form>
    </Field>
  )
}
