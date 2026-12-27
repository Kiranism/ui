/**
 * @title Input group with a leading icon
 * @description Use a leading icon to identify the field.
 * @tags form, controls
 */
"use client"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/registry/components/input-group-control"
import { Building2 } from "lucide-react"

export default function WorkspaceName() {
  return (
    <InputGroup>
      <InputGroupAddon align="inline-start">
        <Building2 aria-hidden="true" />
      </InputGroupAddon>
      <InputGroupInput
        type="text"
        aria-label="Workspace name"
        placeholder="Northwind Studio"
      />
    </InputGroup>
  )
}
