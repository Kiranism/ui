/**
 * @title Input group with password strength
 * @description Show or hide the password and update a strength indicator.
 * @tags form, controls
 */
"use client"

import { CheckIcon, XIcon } from "lucide-react"
import { useId, useState } from "react"
import { Meter, MeterIndicator, MeterTrack } from "@ui-sdk/react/meter"
import { PasswordInput } from "@ui-sdk/react/password-input"
import { InputGroup, InputGroupAddon } from "@/registry/components/input-group-control"
import {
  PasswordInputControl,
  PasswordInputToggle,
} from "@/registry/components/password-input"
import { Label } from "@/components/ui/label"

const requirements = [
  { regex: /.{8,}/, text: "At least 8 characters" },
  { regex: /[0-9]/, text: "At least 1 number" },
  { regex: /[a-z]/, text: "At least 1 lowercase letter" },
  { regex: /[A-Z]/, text: "At least 1 uppercase letter" },
]

export default function Particle() {
  const id = useId()
  const [password, setPassword] = useState("")
  const [isVisible, setIsVisible] = useState(false)

  const strength = requirements.map((req) => ({
    met: req.regex.test(password),
    text: req.text,
  }))

  const strengthScore = strength.filter(({ met }) => met).length

  const getStrengthColor = (score: number) => {
    if (score === 0) return "bg-border"
    if (score <= 1) return "bg-destructive"
    if (score <= 2) return "bg-destructive/70"
    if (score === 3) return "bg-primary/60"
    return "bg-primary"
  }

  const getStrengthText = (score: number) => {
    if (score === 0) return "Enter a password"
    if (score <= 2) return "Few requirements met"
    if (score === 3) return "Most requirements met"
    return "All requirements met"
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-2">
        <Label htmlFor={id}>Password</Label>
        <PasswordInput
          render={<InputGroup />}
          autoComplete="new-password"
          value={password}
          onValueChange={setPassword}
          visible={isVisible}
          onVisibleChange={setIsVisible}
        >
          <PasswordInputControl
            aria-describedby={`${id}-description`}
            id={id}
            data-agent-secret
            data-slot="input-group-control"
            placeholder="Password"
          />
          <InputGroupAddon align="inline-end">
            <PasswordInputToggle
              aria-label={isVisible ? "Hide password" : "Show password"}
            />
          </InputGroupAddon>
        </PasswordInput>
      </div>

      <Meter
        aria-label="Password strength"
        value={strengthScore}
        max={requirements.length}
      >
        <MeterTrack className="h-1 w-full overflow-hidden rounded-full bg-border">
          <MeterIndicator
            className={`h-full ${getStrengthColor(strengthScore)} duration-500 ease-out motion-safe:transition-[width]`}
          />
        </MeterTrack>
      </Meter>

      <p
        className="text-sm font-medium text-foreground"
        id={`${id}-description`}
      >
        {getStrengthText(strengthScore)}. Must contain:
      </p>

      <ul aria-label="Password requirements" className="flex flex-col gap-1.5">
        {strength.map((req) => (
          <li className="flex items-center gap-2" key={req.text}>
            {req.met ? (
              <CheckIcon
                aria-hidden="true"
                className="size-4 text-emerald-500"
              />
            ) : (
              <XIcon
                aria-hidden="true"
                className="size-4 text-muted-foreground/80"
              />
            )}
            <span
              className={`text-xs ${req.met ? "text-success-foreground" : "text-muted-foreground"}`}
            >
              {req.text}
              <span className="sr-only">
                {req.met ? " - Requirement met" : " - Requirement not met"}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
