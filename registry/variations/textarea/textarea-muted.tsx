/**
 * @title Textarea with a muted surface
 * @description Use a tinted background and a transparent border while retaining focus feedback.
 * @tags form, settings
 */
"use client"

import { Textarea } from "@/registry/components/ui-sdk-textarea"

export default function NotesTextarea() {
  return (
    <div className="w-full max-w-sm">
      <Textarea
        aria-label="Review notes"
        placeholder="Add review notes"
        className="border-transparent bg-muted dark:bg-muted"
      />
    </div>
  )
}
