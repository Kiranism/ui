/**
 * @title Input group with password strength
 * @description Show or hide the password and update a strength indicator.
 * @tags form, controls
 */
"use client"

import {
  InputGroup,
  InputGroupAddon,
} from "@/registry/components/input-group-control"
import { useState, useId } from "react"
import { CircleCheck, CircleDashed } from "lucide-react"
import { Meter, MeterTrack, MeterIndicator } from "@ui-sdk/react/meter"
import { PasswordInput } from "@ui-sdk/react/password-input"
import {
  PasswordInputControl,
  PasswordInputToggle,
} from "@/registry/components/password-input"
import { Label } from "@/components/ui/label"

export default function AccountPassword() {
  const field = useId()
  const [secret, setSecret] = useState("")
  const [revealed, setRevealed] = useState(false)
  const criteria = [
    { name: "8 characters", pass: secret.length >= 8 },
    { name: "Uppercase", pass: /[A-Z]/.test(secret) },
    { name: "Lowercase", pass: /[a-z]/.test(secret) },
    { name: "Number", pass: /[0-9]/.test(secret) },
  ]
  const total = criteria.reduce((sum, rule) => sum + Number(rule.pass), 0)
  return (
    <section className="grid w-full gap-2">
      <div className="flex items-center justify-between">
        <Label htmlFor={field}>Password</Label>
        <span
          id={field + "-summary"}
          aria-live="polite"
          className="text-xs text-muted-foreground"
        >
          {total} of {criteria.length} met
        </span>
      </div>
      <PasswordInput
        render={<InputGroup />}
        value={secret}
        onValueChange={setSecret}
        visible={revealed}
        onVisibleChange={setRevealed}
        autoComplete="new-password"
      >
        <PasswordInputControl
          id={field}
          data-slot="input-group-control"
          data-agent-secret
          aria-describedby={field + "-summary " + field + "-checks"}
          placeholder="Create a password"
        />
        <InputGroupAddon align="inline-end">
          <PasswordInputToggle
            aria-label={revealed ? "Hide password" : "Show password"}
          />
        </InputGroupAddon>
      </PasswordInput>
      <Meter
        value={total}
        max={criteria.length}
        aria-label="Password strength"
      >
        <MeterTrack className="h-1.5 overflow-hidden rounded-md bg-muted">
          <MeterIndicator className="h-full rounded-md bg-primary motion-safe:transition-[width]" />
        </MeterTrack>
      </Meter>
      <ul id={field + "-checks"} className="grid grid-cols-2 gap-1 text-xs">
        {criteria.map(({ name, pass }) => {
          const Icon = pass ? CircleCheck : CircleDashed
          return (
            <li
              key={name}
              className={pass ? "text-foreground" : "text-muted-foreground"}
            >
              <Icon aria-hidden="true" className="me-1 inline size-3.5" />
              {name}
              <span className="sr-only">{pass ? " met" : " missing"}</span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
