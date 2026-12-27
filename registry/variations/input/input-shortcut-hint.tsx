/**
 * @title Search input with a shortcut hint
 * @description Show the slash key inside a search field as a shortcut hint.
 * @tags form, search
 */
"use client"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/registry/components/input-group-control"

import { Kbd } from "@/components/ui/kbd"

export default function SearchInputWithHint() {
  return (
    <InputGroup className="w-full max-w-xs">
      <InputGroupInput
        aria-label="Search reports"
        type="search"
        placeholder="Search reports"
      />
      <InputGroupAddon align="inline-end" aria-hidden="true">
        <Kbd>/</Kbd>
      </InputGroupAddon>
    </InputGroup>
  )
}
