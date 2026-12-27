/**
 * @title Input group with a badge
 * @description Show the fixed status of the value in an inline badge.
 * @tags form, controls
 */
"use client"

import { Badge } from "@/components/ui/badge"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/registry/components/input-group-control"

export default function Particle() {
  return (
    <InputGroup>
      <InputGroupInput
        aria-label="Search query"
        placeholder="Type to search…"
        type="search"
      />
      <InputGroupAddon align="inline-end">
        <Badge variant="secondary">Badge</Badge>
      </InputGroupAddon>
    </InputGroup>
  )
}
