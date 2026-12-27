/**
 * @title Input group with an end icon
 * @description Place the supporting icon after the input.
 * @tags form, controls
 */
"use client"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/registry/components/input-group-control"
import { Mail } from "lucide-react"

export default function InvoiceContact() {
  return (
    <InputGroup>
      <InputGroupAddon align="inline-end">
        <Mail aria-hidden="true" />
      </InputGroupAddon>
      <InputGroupInput
        type="email"
        aria-label="Billing email"
        placeholder="billing@example.org"
      />
    </InputGroup>
  )
}
