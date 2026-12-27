/**
 * @title Read-only input
 * @description Keep a value focusable and selectable while preventing changes.
 * @tags form, settings
 */
"use client"

import { Input } from "@/components/ui/input"

export default function TextInputExample() {
  return (
    <div className="w-full max-w-xs">
      <Input
        aria-label="Workspace identifier"
        defaultValue="atlas-studio"
        readOnly
        className="bg-muted dark:bg-muted"
      />
    </div>
  )
}
