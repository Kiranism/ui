/**
 * @title Input group with a text suffix
 * @description Keep a fixed email domain visible after the editable username.
 * @tags form, controls
 */
"use client"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/registry/components/input-group-control"

export default function Mailbox() {
  return (
    <InputGroup>
      <InputGroupInput
        aria-label="Email username"
        autoCapitalize="none"
        spellCheck={false}
        placeholder="hello"
      />
      <InputGroupAddon align="inline-end">
        <InputGroupText>@studio.test</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
  )
}
