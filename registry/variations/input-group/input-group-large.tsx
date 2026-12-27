/**
 * @title Large input group
 * @description Give the grouped input and icon more room with a taller control.
 * @tags form, controls
 */
"use client"

import { SearchIcon } from "lucide-react"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/registry/components/input-group-control"

export default function Particle() {
  return (
    <InputGroup className="h-10 [&_input]:h-10">
      <InputGroupInput aria-label="Search" placeholder="Search" type="search" />
      <InputGroupAddon>
        <SearchIcon aria-hidden="true" />
      </InputGroupAddon>
    </InputGroup>
  )
}
