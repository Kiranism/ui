/**
 * @title Pill-shaped input
 * @description Give a text input a fully rounded border.
 * @tags form, settings
 */
"use client"

import { Input } from "@/components/ui/input"

export default function TextInputExample() {
  return (
    <div className="w-full max-w-xs">
      <Input
        aria-label="Search projects"
        type="search"
        placeholder="Search projects"
        className="rounded-full px-4"
      />
    </div>
  )
}
