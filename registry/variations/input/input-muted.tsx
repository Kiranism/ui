/**
 * @title Input with a muted surface
 * @description Use a tinted surface and a transparent border while preserving the focus ring.
 * @tags form, settings
 */
"use client"

import { Input } from "@/components/ui/input"

export default function TextInputExample() {
  return (
    <div className="w-full max-w-xs">
      <Input
        aria-label="Billing email"
        type="email"
        placeholder="Billing email"
        className="border-transparent bg-muted shadow-none dark:bg-muted"
      />
    </div>
  )
}
