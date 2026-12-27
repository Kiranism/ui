/**
 * @title Large textarea
 * @description Give longer drafts more space and padding in a textarea.
 * @tags form, settings
 */
"use client"

import { Textarea } from "@/registry/components/ui-sdk-textarea"

export default function NotesTextarea() {
  return (
    <div className="w-full max-w-sm">
      <Textarea
        aria-label="Extended notes"
        placeholder="Add detailed notes"
        className="min-h-32 px-3.5 py-3"
      />
    </div>
  )
}
