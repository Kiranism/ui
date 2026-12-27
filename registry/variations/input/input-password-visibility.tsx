/**
 * @title Password visibility toggle
 * @description Show or hide the password using a named button with a tooltip.
 * @tags form, settings
 */
"use client"

import * as React from "react"

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  PasswordInput,
  PasswordInputControl,
  PasswordInputToggle,
} from "@/registry/components/password-input"

export default function PasswordVisibilityInput() {
  const [visible, setVisible] = React.useState(false)
  const label = visible ? "Hide password" : "Show password"

  return (
    <PasswordInput
      visible={visible}
      onVisibleChange={setVisible}
      autoComplete="new-password"
      className="max-w-xs"
    >
      <PasswordInputControl
        aria-label="Password"
        placeholder="Enter your password"
      />
      <Tooltip type="label">
        <TooltipTrigger render={<PasswordInputToggle aria-label={label} />} />
        <TooltipContent>{label}</TooltipContent>
      </Tooltip>
    </PasswordInput>
  )
}
