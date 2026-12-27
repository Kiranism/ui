/**
 * @title Switch with a description
 * @description Explain what turns on when a person changes the switch.
 * @tags settings, form
 */
"use client"

import { useId } from "react"
import { Switch } from "@/components/ui/switch"

export default function SettingExample() {
  const hintId = useId()
  return (
    <label className="flex items-start gap-2 text-sm">
      <Switch
        aria-label="Incident notifications"
        aria-describedby={hintId}
        defaultChecked
      />
      <span className="grid gap-1">
        <span className="font-medium">Incident notifications</span>
        <span id={hintId} className="text-xs text-muted-foreground">
          Send a notification when an incident opens or is resolved.
        </span>
      </span>
    </label>
  )
}
