/**
 * @title Large input group
 * @description Give the grouped input and icon more room with a taller control.
 * @tags form, controls
 */
"use client"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/registry/components/input-group-control"
import { Users } from "lucide-react"

export default function DirectorySearch() {
  return (
    <InputGroup className="h-11 [&_input]:h-full">
      <InputGroupAddon align="inline-start">
        <Users aria-hidden="true" />
      </InputGroupAddon>
      <InputGroupInput
        type="search"
        aria-label="Search directory"
        placeholder="Find someone on the team"
      />
    </InputGroup>
  )
}
