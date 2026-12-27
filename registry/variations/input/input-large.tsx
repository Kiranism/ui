/**
 * @title Large input
 * @description Use a taller text field with a more spacious target.
 * @tags form, settings
 */
"use client"

import { Input } from "@/components/ui/input"

export default function TextInputExample() {
  return (
    <div className="w-full max-w-xs">
      <Input
        aria-label="Workspace title"
        placeholder="Workspace title"
        className="h-11 px-3.5"
      />
    </div>
  )
}
