/**
 * @title Password with Caps Lock warning
 * @description Warns while Caps Lock is on and the field has focus.
 * @tags form, sign-in
 */
"use client"

import { ArrowBigUpIcon } from "lucide-react"

import { Field, FieldLabel } from "@/components/ui/field"
import {
  PasswordInput,
  PasswordInputControl,
  PasswordInputToggle,
} from "@/registry/components/password-input"

export default function PasswordInputCapsLock() {
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel htmlFor="password-caps-lock">Password</FieldLabel>
      <PasswordInput className="group/password">
        <PasswordInputControl
          id="password-caps-lock"
          aria-describedby="password-caps-lock-warning"
        />
        <ArrowBigUpIcon
          aria-hidden
          className="me-1 hidden size-4 text-amber-600 group-data-[capslock]/password:block dark:text-amber-400"
        />
        <PasswordInputToggle />
      </PasswordInput>
      <p
        id="password-caps-lock-warning"
        aria-live="polite"
        className="h-5 text-sm text-amber-700 dark:text-amber-400"
      >
        <span className="hidden group-has-[[data-capslock]]/field:inline">
          Caps Lock is on
        </span>
      </p>
    </Field>
  )
}
