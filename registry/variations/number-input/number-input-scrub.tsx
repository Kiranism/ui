/**
 * @title Scrub to change
 * @description Drag the letter sideways to change the value, like in a design tool.
 * @tags form, editor
 */
"use client"

import { MoveHorizontalIcon } from "lucide-react"

import {
  NumberInput,
  NumberInputControl,
  NumberInputGroup,
  NumberInputScrubArea,
  NumberInputScrubAreaCursor,
} from "@/registry/components/number-input"

const fields = [
  { label: "Width", handle: "W", defaultValue: 320 },
  { label: "Height", handle: "H", defaultValue: 240 },
]

export default function NumberInputScrub() {
  return (
    <div
      role="group"
      aria-label="Size"
      className="grid w-full max-w-xs grid-cols-2 gap-2"
    >
      {fields.map(({ label, handle, defaultValue }) => (
        <NumberInput key={label} defaultValue={defaultValue} min={0}>
          <NumberInputGroup>
            <NumberInputScrubArea pixelsPerStep={2} className="h-full ps-2.5">
              <span
                aria-hidden="true"
                className="text-xs font-medium text-muted-foreground"
              >
                {handle}
              </span>
              <NumberInputScrubAreaCursor>
                <MoveHorizontalIcon aria-hidden="true" />
              </NumberInputScrubAreaCursor>
            </NumberInputScrubArea>
            <NumberInputControl aria-label={label} className="ps-2" />
          </NumberInputGroup>
        </NumberInput>
      ))}
    </div>
  )
}
