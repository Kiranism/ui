/**
 * @title Input group with an inner label
 * @description Place a clickable email label and help within the group.
 * @tags form, controls
 */
"use client"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/registry/components/input-group-control"
import { useId } from "react"
import { Label } from "@/components/ui/label"

export default function DeliveryEmail() {
  const address = useId()
  return (
    <InputGroup>
      <InputGroupAddon align="block-start" className="justify-between">
        <Label htmlFor={address}>Receipt email</Label>
        <span id={address + "-note"} className="text-xs">
          Optional
        </span>
      </InputGroupAddon>
      <InputGroupInput
        id={address}
        aria-describedby={address + "-note"}
        type="email"
        placeholder="Send a copy to…"
        autoComplete="email"
      />
    </InputGroup>
  )
}
