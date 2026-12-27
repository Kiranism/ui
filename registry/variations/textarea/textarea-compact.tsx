/**
 * @title Compact textarea
 * @description Use a smaller textarea for short notes in a compact form.
 * @tags form, settings
 */
"use client"

import { Textarea } from "@/registry/components/ui-sdk-textarea"

export default function NotesTextarea() {
  return (
    <div className="w-full max-w-sm">
      <Textarea
        aria-label="Short note"
        placeholder="Add a short note"
        className="min-h-12 px-2 py-1 text-xs md:text-xs"
      />
    </div>
  )
}
