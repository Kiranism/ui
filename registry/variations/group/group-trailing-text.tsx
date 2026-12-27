/**
 * @title Group with trailing text
 * @description Show a fixed domain extension after the editable name.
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
      <Input aria-label="Domain" defaultValue="example" id={id} type="text" />
      <ButtonGroupSeparator />
      <ButtonGroupText
        render={<Label aria-label="Domain suffix" htmlFor={id} />}
      >
        .com
      </ButtonGroupText>
    </ButtonGroup>
  )
}
