/**
 * @title Toggle group with a disabled item
 * @description Keep other formatting options active while one option is unavailable.
 * @tags controls, editor
 */
"use client"

import { BoldIcon, ItalicIcon, UnderlineIcon } from "lucide-react"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export default function FormattingGroup() {
  return (
    <ToggleGroup aria-label="Text formatting" defaultValue={["bold"]}>
      <ToggleGroupItem aria-label="Bold" value="bold">
        <BoldIcon aria-hidden="true" />
      </ToggleGroupItem>
      <ToggleGroupItem aria-label="Italic" value="italic" disabled>
        <ItalicIcon aria-hidden="true" />
      </ToggleGroupItem>
      <ToggleGroupItem aria-label="Underline" value="underline">
        <UnderlineIcon aria-hidden="true" />
      </ToggleGroupItem>
    </ToggleGroup>
  )
}
