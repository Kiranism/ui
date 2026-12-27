/**
 * @title Checkbox card
 * @description Make the full option card a label for its checkbox.
 * @tags settings, form
 */
"use client"

import { useId } from "react"
import { Checkbox } from "@/components/ui/checkbox"

export default function SettingExample() {
  const hintId = useId()
  return (
    <label className="flex w-full max-w-sm items-start gap-3 rounded-xl border p-4 hover:bg-muted/40 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring">
      <Checkbox
        aria-label="Include activity history"
        aria-describedby={hintId}
        defaultChecked
      />
      <span className="grid gap-1">
        <span className="font-medium">Include activity history</span>
        <span id={hintId} className="text-xs text-muted-foreground">
          Add recent activity to the report export.
        </span>
      </span>
    </label>
  )
}
