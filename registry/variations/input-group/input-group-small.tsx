/**
 * @title Small input group
 * @description Place an icon beside the input in a compact control.
 * @tags form, controls
 */
"use client"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/registry/components/input-group-control"
import { ListFilter } from "lucide-react"

export default function FilterIssues() {
  return (
    <InputGroup className="h-7 [&_input]:h-7">
      <InputGroupAddon align="inline-start">
        <ListFilter aria-hidden="true" />
      </InputGroupAddon>
      <InputGroupInput
        type="search"
        aria-label="Filter issues"
        placeholder="Filter by title"
      />
    </InputGroup>
  )
}
