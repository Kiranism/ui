/**
 * @title Two-row textarea
 * @description Keep a short multiline field at two rows while it is edited.
 * @tags form, settings
 */
"use client"

import { Textarea } from "@/registry/components/ui-sdk-textarea"

export default function NotesTextarea() {
  return (
    <div className="w-full max-w-sm">
      <Textarea
        aria-label="Short message"
        placeholder="Add a short message"
        rows={2}
        className="field-sizing-fixed min-h-0 resize-none"
      />
    </div>
  )
}
