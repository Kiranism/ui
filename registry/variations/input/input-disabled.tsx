/**
 * @title Disabled input
 * @description Display a field that cannot be edited in the current context.
 * @tags form, settings
 */
"use client"

import { Input } from "@/components/ui/input"

export default function TextInputExample() {
  return (
    <div className="w-full max-w-xs">
      <Input
        aria-label="Managed workspace ID"
        defaultValue="atlas-009"
        disabled
      />
    </div>
  )
}
