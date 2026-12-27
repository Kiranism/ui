/**
 * @title Small input group
 * @description Place an icon beside the input in a compact control.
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
    <InputGroup className="h-7 [&_input]:h-7">
      <InputGroupInput aria-label="Search" placeholder="Search" type="search" />
      <InputGroupAddon>
        <SearchIcon aria-hidden="true" />
      </InputGroupAddon>
    </InputGroup>
  )
}
