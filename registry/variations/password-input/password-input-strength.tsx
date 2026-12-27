/**
 * @title Password with strength meter
 * @description A four-step meter and a word for how strong the password is.
 * @tags form, sign-up, security
 */
"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Field, FieldLabel } from "@/components/ui/field"
import {
  PasswordInput,
  PasswordInputControl,
  PasswordInputToggle,
} from "@/registry/components/password-input"

const levels = ["Too short", "Weak", "Fair", "Good", "Strong"] as const

/** 0 to 4: length, then one point each for case mix, digits and symbols. */
function score(password: string) {
  if (password.length < 8) return 0
  return (
    1 +
    Number(/[a-z]/.test(password) && /[A-Z]/.test(password)) +
    Number(/\d/.test(password)) +
    Number(/[^A-Za-z0-9]/.test(password))
  )
}

export default function PasswordInputStrength() {
  const [password, setPassword] = React.useState("")
  const strength = score(password)

  return (
    <Field className="w-full max-w-xs">
      <FieldLabel htmlFor="password-strength">Create a password</FieldLabel>
      <PasswordInput
        autoComplete="new-password"
        value={password}
        onValueChange={setPassword}
      >
        <PasswordInputControl
          id="password-strength"
          aria-describedby="password-strength-level"
        />
        <PasswordInputToggle />
      </PasswordInput>
      <div aria-hidden className="grid grid-cols-4 gap-1">
        {[1, 2, 3, 4].map((step) => (
          <span
            key={step}
            className={cn(
              "h-1 rounded-full bg-muted transition-colors",
              password &&
                step <= strength &&
                (strength <= 1
                  ? "bg-destructive"
                  : strength === 2
                    ? "bg-amber-500"
                    : "bg-emerald-500")
            )}
          />
        ))}
      </div>
      <p
        id="password-strength-level"
        aria-live="polite"
        className="text-sm text-muted-foreground"
      >
        {password ? levels[strength] : "Use 8 or more characters"}
      </p>
    </Field>
  )
}
