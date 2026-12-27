/**
 * @title Compact input
 * @description Use a shorter text field in a dense settings layout.
 * @tags form, settings
 */
"use client"

import { Input } from "@/components/ui/input"

export default function TextInputExample() {
  return (
    <div className="w-full max-w-xs">
      <Input
        aria-label="Short label"
        placeholder="Short label"
        className="h-7 text-xs md:text-xs"
      />
    </div>
  )
}
