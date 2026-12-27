/**
 * @title Switch card
 * @description Toggle a setting using a full-width preference card.
 * @tags settings, form
 */
"use client"

import { useId } from "react"
import { Switch } from "@/components/ui/switch"

export default function SettingExample() {
  const hintId = useId()
  return (
    <label className="flex w-full max-w-sm items-start gap-3 rounded-xl border p-4 hover:bg-muted/40 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring">
      <Switch
        aria-label="Usage alerts"
        aria-describedby={hintId}
        defaultChecked
      />
      <span className="grid gap-1">
        <span className="font-medium">Usage alerts</span>
        <span id={hintId} className="text-xs text-muted-foreground">
          Send a warning when the workspace approaches its plan limits.
        </span>
      </span>
    </label>
  )
}
