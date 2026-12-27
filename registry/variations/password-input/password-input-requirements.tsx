/**
 * @title Password with requirements checklist
 * @description Each rule ticks off as the password meets it.
 * @tags form, sign-up, security
 */
"use client"

import * as React from "react"
import { CheckIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Field, FieldLabel } from "@/components/ui/field"
import {
  PasswordInput,
  PasswordInputControl,
  PasswordInputToggle,
} from "@/registry/components/password-input"

const rules = [
  {
    label: "At least 8 characters",
    test: (value: string) => value.length >= 8,
  },
  { label: "A number", test: (value: string) => /\d/.test(value) },
  {
    label: "An uppercase and a lowercase letter",
    test: (value: string) => /[a-z]/.test(value) && /[A-Z]/.test(value),
  },
  {
    label: "A symbol like ! or #",
    test: (value: string) => /[^A-Za-z0-9]/.test(value),
  },
]

export default function PasswordInputRequirements() {
  const [password, setPassword] = React.useState("")

  return (
    <Field className="w-full max-w-xs">
      <FieldLabel htmlFor="password-requirements">Create a password</FieldLabel>
      <PasswordInput
        autoComplete="new-password"
        value={password}
        onValueChange={setPassword}
      >
        <PasswordInputControl
          id="password-requirements"
          aria-describedby="password-requirements-list"
        />
        <PasswordInputToggle />
      </PasswordInput>
      <ul id="password-requirements-list" className="flex flex-col gap-1.5">
        {rules.map((rule) => {
          const met = rule.test(password)
          return (
            <li
              key={rule.label}
              className={cn(
                "flex items-center gap-2 text-sm transition-colors",
                met ? "text-foreground" : "text-muted-foreground"
              )}
            >
              {met ? (
                <CheckIcon
                  aria-hidden
                  className="size-4 text-emerald-600 dark:text-emerald-400"
                />
              ) : (
                <XIcon aria-hidden className="size-4" />
              )}
              <span>
                {rule.label}
                <span className="sr-only">{met ? ", met" : ", not met"}</span>
              </span>
            </li>
          )
        })}
      </ul>
    </Field>
  )
}
