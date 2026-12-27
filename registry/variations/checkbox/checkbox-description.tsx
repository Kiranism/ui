/**
 * @title Checkbox with a description
 * @description Explain what a selection includes beside its label.
 * @tags settings, form
 */
"use client"

import { useId } from "react"
import { Checkbox } from "@/components/ui/checkbox"

export default function SettingExample() {
  const hintId = useId()
  return (
    <label className="flex items-start gap-2 text-sm">
      <Checkbox
        aria-label="Notify reviewers"
        aria-describedby={hintId}
        defaultChecked
      />
      <span className="grid gap-1">
        <span className="font-medium">Notify reviewers</span>
        <span id={hintId} className="text-xs text-muted-foreground">
          Send an email to everyone assigned to review this document.
        </span>
      </span>
    </label>
  )
}
