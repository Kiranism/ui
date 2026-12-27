/**
 * @title Group with fixed currency text
 * @description Show the currency code next to the editable price.
 * @tags form, controls
 */
"use client"

import { useId } from "react"
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group"
import { Input } from "@/components/ui/input"

export default function UnitPrice() {
  const hint = useId()
  return (
    <ButtonGroup className="w-full" aria-label="Unit price in euros">
      <Input
        aria-describedby={hint}
        aria-label="Unit price in euros"
        placeholder="12.50"
        inputMode="decimal"
      />
      <ButtonGroupText id={hint}>EUR</ButtonGroupText>
    </ButtonGroup>
  )
}
