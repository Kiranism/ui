"use client"

import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import {
  PasswordInput,
  PasswordInputControl,
  PasswordInputToggle,
} from "@/registry/components/password-input"

export default function PasswordInputDemo() {
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel htmlFor="password-demo">Password</FieldLabel>
      <PasswordInput name="password">
        <PasswordInputControl id="password-demo" placeholder="Your password" />
        <PasswordInputToggle />
      </PasswordInput>
      <FieldDescription>Use at least 8 characters.</FieldDescription>
    </Field>
  )
}
