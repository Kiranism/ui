/**
 * @title Group with fixed currency text
 * @description Show the currency code next to the editable price.
 * @tags form, controls
 */
"use client"

import { useId } from "react"
import {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
} from "@/components/ui/button-group"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function Particle() {
  const id = useId()
  return (
    <ButtonGroup aria-label="Price input">
      <Input
        aria-label="Enter the amount"
        className="text-right"
        defaultValue="100"
        id={id}
        type="text"
      />
      <ButtonGroupSeparator />
      <ButtonGroupText render={<Label aria-label="Currency" htmlFor={id} />}>
        USD
      </ButtonGroupText>
    </ButtonGroup>
  )
}
