/**
 * @title Multiple-selection toggle group
 * @description Keep more than one formatting option pressed at a time.
 * @tags controls, editor
 */
"use client"

import { BoldIcon, ItalicIcon, UnderlineIcon } from "lucide-react"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export default function FormattingGroup() {
  return (
    <ToggleGroup multiple aria-label="Text formatting" defaultValue={["bold"]}>
      <ToggleGroupItem aria-label="Bold" value="bold">
        <BoldIcon aria-hidden="true" />
      </ToggleGroupItem>
      <ToggleGroupItem aria-label="Italic" value="italic">
        <ItalicIcon aria-hidden="true" />
      </ToggleGroupItem>
      <ToggleGroupItem aria-label="Underline" value="underline">
        <UnderlineIcon aria-hidden="true" />
      </ToggleGroupItem>
    </ToggleGroup>
  )
}
