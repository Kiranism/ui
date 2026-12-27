/**
 * @title Vertical outline toggle group
 * @description Stack and connect bordered toggles with vertical keyboard navigation.
 * @tags controls, editor
 */
"use client"

import { BoldIcon, ItalicIcon, UnderlineIcon } from "lucide-react"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export default function FormattingGroup() {
  return (
    <ToggleGroup
      orientation="vertical"
      variant="outline"
      spacing={0}
      aria-label="Text formatting"
      defaultValue={["bold"]}
    >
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
