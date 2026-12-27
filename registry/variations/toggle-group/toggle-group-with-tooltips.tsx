/**
 * @title Toggle group with tooltips
 * @description Expose icon control names visually on hover and focus.
 * @tags controls, editor
 */
"use client"

import { BoldIcon, ItalicIcon, UnderlineIcon } from "lucide-react"

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export default function FormattingGroup() {
  return (
    <ToggleGroup multiple aria-label="Text formatting" defaultValue={["bold"]}>
      <Tooltip delay={350} type="label">
        <TooltipTrigger
          render={<ToggleGroupItem aria-label="Bold" value="bold" />}
        >
          <BoldIcon aria-hidden="true" />
        </TooltipTrigger>
        <TooltipContent>Bold</TooltipContent>
      </Tooltip>
      <Tooltip delay={350} type="label">
        <TooltipTrigger
          render={<ToggleGroupItem aria-label="Italic" value="italic" />}
        >
          <ItalicIcon aria-hidden="true" />
        </TooltipTrigger>
        <TooltipContent>Italic</TooltipContent>
      </Tooltip>
      <Tooltip delay={350} type="label">
        <TooltipTrigger
          render={<ToggleGroupItem aria-label="Underline" value="underline" />}
        >
          <UnderlineIcon aria-hidden="true" />
        </TooltipTrigger>
        <TooltipContent>Underline</TooltipContent>
      </Tooltip>
    </ToggleGroup>
  )
}
