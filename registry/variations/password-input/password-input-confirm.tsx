/**
 * @title Password with confirmation
 * @description A second field that says when the two don't match.
 * @tags form, sign-up, validation
 */
"use client"

import * as React from "react"

import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import {
  PasswordInput,
  PasswordInputControl,
  PasswordInputToggle,
} from "@/registry/components/password-input"

export default function PasswordInputConfirm() {
  const [password, setPassword] = React.useState("")
  const [confirm, setConfirm] = React.useState("")
  const mismatch = confirm.length > 0 && confirm !== password

  return (
    <FieldGroup className="w-full max-w-xs">
      <Field>
        <FieldLabel htmlFor="password-new">New password</FieldLabel>
        <PasswordInput
          autoComplete="new-password"
          value={password}
          onValueChange={setPassword}
        >
          <PasswordInputControl id="password-new" />
          <PasswordInputToggle aria-label="Show new password" />
        </PasswordInput>
      </Field>
      <Field data-invalid={mismatch || undefined}>
        <FieldLabel htmlFor="password-confirm">Confirm password</FieldLabel>
        <PasswordInput
          autoComplete="new-password"
          value={confirm}
          onValueChange={setConfirm}
        >
          <PasswordInputControl
            id="password-confirm"
            aria-invalid={mismatch || undefined}
          />
          <PasswordInputToggle aria-label="Show confirmed password" />
        </PasswordInput>
        {mismatch && (
          <FieldError errors={[{ message: "The passwords don't match" }]} />
        )}
      </Field>
    </FieldGroup>
  )
}
