/**
 * @title Group with leading text
 * @description Show a fixed protocol before the editable domain.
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
    <ButtonGroup aria-label="Domain input">
      <ButtonGroupText render={<Label aria-label="Domain" htmlFor={id} />}>
        https://
      </ButtonGroupText>
      <ButtonGroupSeparator />
      <Input
        aria-label="Domain"
        defaultValue="example.com"
        id={id}
        type="text"
      />
    </ButtonGroup>
  )
}
