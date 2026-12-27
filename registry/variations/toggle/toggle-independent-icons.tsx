/**
 * @title Independent icon toggles
 * @description Toggle bold, italic, and underline independently in a labeled control group.
 * @tags controls, editor
 */
"use client"

import { BoldIcon, ItalicIcon, UnderlineIcon } from "lucide-react"

import { Toggle } from "@/components/ui/toggle"

export default function IndependentFormattingToggles() {
  return (
    <div role="group" aria-label="Formatting options" className="flex gap-1.5">
      <Toggle variant="outline" aria-label="Bold">
        <BoldIcon aria-hidden="true" />
      </Toggle>
      <Toggle variant="outline" aria-label="Italic">
        <ItalicIcon aria-hidden="true" />
      </Toggle>
      <Toggle variant="outline" aria-label="Underline">
        <UnderlineIcon aria-hidden="true" />
      </Toggle>
    </div>
  )
}
