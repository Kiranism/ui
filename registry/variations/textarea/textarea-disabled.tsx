/**
 * @title Disabled textarea
 * @description Show that a message field is unavailable.
 * @tags form, settings
 */
"use client"

import { Textarea } from "@/registry/components/ui-sdk-textarea"

export default function NotesTextarea() {
  return (
    <div className="w-full max-w-sm">
      <Textarea
        aria-label="Archived project notes"
        placeholder="Editing is disabled"
        disabled
      />
    </div>
  )
}
