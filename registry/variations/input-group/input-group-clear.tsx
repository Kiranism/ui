/**
 * @title Input group with clear
 * @description Clear the field and return focus without an extra tab stop.
 * @tags form, controls
 */
"use client"

import { XIcon } from "lucide-react"
import { InputClear } from "@ui-sdk/react/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupButton,
} from "@/registry/components/input-group-control"

export default function Example() {
  return (
    <InputGroup className="max-w-sm">
      <InputGroupInput
        aria-label="Text with clear button"
        defaultValue="Clear me"
        placeholder="Enter text"
      />
      <InputGroupAddon align="inline-end" className="empty:hidden">
        <InputClear
          aria-label="Clear input"
          tabIndex={-1}
          render={<InputGroupButton size="icon-xs" />}
        >
          <XIcon aria-hidden="true" />
        </InputClear>
      </InputGroupAddon>
    </InputGroup>
  )
}
