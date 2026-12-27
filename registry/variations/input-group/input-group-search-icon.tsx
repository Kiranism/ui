/**
 * @title Input group with a search icon
 * @description Show a search glyph next to the query.
 * @tags form, controls
 */
"use client"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/registry/components/input-group-control"
import { Search } from "lucide-react"

export default function FindFile() {
  return (
    <InputGroup>
      <InputGroupAddon align="inline-start">
        <Search aria-hidden="true" />
      </InputGroupAddon>
      <InputGroupInput
        type="search"
        aria-label="Search files"
        placeholder="Find a file by name"
      />
    </InputGroup>
  )
}
