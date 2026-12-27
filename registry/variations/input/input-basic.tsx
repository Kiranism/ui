/**
 * @title Basic input
 * @description Enter a short project name using a standard text field.
 * @tags form, settings
 */
"use client"

import { Input } from "@/components/ui/input"

export default function TextInputExample() {
  return (
    <div className="w-full max-w-xs">
      <Input aria-label="Project name" placeholder="Project name" />
    </div>
  )
}
