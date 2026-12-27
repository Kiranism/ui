/**
 * @title Read-only textarea
 * @description Allow selecting and copying a message while preventing edits.
 * @tags form, settings
 */
"use client"

import { Textarea } from "@/registry/components/ui-sdk-textarea"

export default function NotesTextarea() {
  return (
    <div className="w-full max-w-sm">
      <Textarea
        aria-label="Archived message"
        defaultValue="This note is part of the archived report."
        readOnly
        className="bg-muted dark:bg-muted"
      />
    </div>
  )
}
