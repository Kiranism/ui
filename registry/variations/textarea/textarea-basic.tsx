/**
 * @title Basic textarea
 * @description Enter multiple lines of notes in a standard textarea.
 * @tags form, settings
 */
"use client"

import { Textarea } from "@/registry/components/ui-sdk-textarea"

export default function NotesTextarea() {
  return (
    <div className="w-full max-w-sm">
      <Textarea aria-label="Project notes" placeholder="Add a note" />
    </div>
  )
}
