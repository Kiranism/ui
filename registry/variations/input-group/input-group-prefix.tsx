/**
 * @title Input group with a text prefix
 * @description Keep a fixed prefix visible while editing the value.
 * @tags form, controls
 */
"use client"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/registry/components/input-group-control"

export default function TeamHandle() {
  return (
    <InputGroup>
      <InputGroupAddon align="inline-start">
        <InputGroupText>@</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput
        aria-label="Team handle"
        autoCapitalize="none"
        spellCheck={false}
        placeholder="design"
      />
    </InputGroup>
  )
}
