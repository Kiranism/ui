/**
 * @title Animated shared tooltip
 * @description Move a single tooltip between multi-select formatting controls and update its label.
 * @tags help, editor
 */
"use client"

import * as React from "react"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  createTooltipController,
} from "@ui-sdk/react/tooltip"

import { BoldIcon, ItalicIcon, UnderlineIcon } from "lucide-react"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

const formats = [
  { id: "bold", label: "Bold", icon: BoldIcon },
  { id: "italic", label: "Italic", icon: ItalicIcon },
  { id: "underline", label: "Underline", icon: UnderlineIcon },
]

export default function AnimatedFormattingTooltip() {
  const [controller] = React.useState(() => createTooltipController<string>())

  return (
    <>
      <ToggleGroup
        aria-label="Text formatting"
        defaultValue={["bold"]}
        multiple
      >
        {formats.map((format) => (
          <TooltipTrigger
            key={format.id}
            controller={controller}
            payload={format.label}
            render={
              <ToggleGroupItem aria-label={format.label} value={format.id} />
            }
          >
            <format.icon aria-hidden="true" />
          </TooltipTrigger>
        ))}
      </ToggleGroup>
      <Tooltip controller={controller} type="label">
        <TooltipContent<string>
          sideOffset={6}
          className="z-10 w-max rounded-md bg-foreground px-2.5 py-1.5 text-xs text-background data-ending-style:opacity-0 data-starting-style:opacity-0 motion-safe:transition-[left,top,opacity] motion-safe:duration-150"
        >
          {(state) => state.payload}
        </TooltipContent>
      </Tooltip>
    </>
  )
}
