/**
 * @title Input group with a badge
 * @description Show the fixed status of the value in an inline badge.
 * @tags form, controls
 */
"use client"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/registry/components/input-group-control"
import { Badge } from "@/components/ui/badge"

export default function RegionIdentifier() {
  return (
    <InputGroup>
      <InputGroupInput readOnly aria-label="Region ID" value="eu-west-1" />
      <InputGroupAddon align="inline-end">
        <Badge variant="outline">Read only</Badge>
      </InputGroupAddon>
    </InputGroup>
  )
}
