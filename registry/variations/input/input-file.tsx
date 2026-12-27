/**
 * @title File input
 * @description Choose a file using the platform file picker.
 * @tags form, settings
 */
"use client"

import { Input } from "@/components/ui/input"

export default function TextInputExample() {
  return (
    <div className="w-full max-w-xs">
      <Input
        aria-label="Choose a document"
        type="file"
        className="h-9 file:me-2"
      />
    </div>
  )
}
