/**
 * @title Password with generate button
 * @description Fills in a strong random password and shows it so it can be saved.
 * @tags form, sign-up, security
 */
"use client"

import * as React from "react"
import { RefreshCwIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import {
  PasswordInput,
  PasswordInputControl,
  PasswordInputToggle,
} from "@/registry/components/password-input"

const CHARACTERS =
  "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!#$%&*?@"

/** A random password from the browser's crypto, without look-alike characters. */
function generate(length = 20) {
  const values = crypto.getRandomValues(new Uint32Array(length))
  return Array.from(
    values,
    (value) => CHARACTERS[value % CHARACTERS.length]
  ).join("")
}

export default function PasswordInputGenerate() {
  const [password, setPassword] = React.useState("")
  const [visible, setVisible] = React.useState(false)

  return (
    <Field className="w-full max-w-sm">
      <FieldLabel htmlFor="password-generate">Password</FieldLabel>
      <div className="flex gap-2">
        <PasswordInput
          autoComplete="new-password"
          value={password}
          onValueChange={setPassword}
          visible={visible}
          onVisibleChange={setVisible}
        >
          <PasswordInputControl id="password-generate" />
          <PasswordInputToggle />
        </PasswordInput>
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            setPassword(generate())
            setVisible(true)
          }}
        >
          <RefreshCwIcon data-icon="inline-start" />
          Generate
        </Button>
      </div>
      <FieldDescription>
        Generated passwords are 20 characters. Save it in your password manager.
      </FieldDescription>
    </Field>
  )
}
