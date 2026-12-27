/**
 * @title Group with trailing text
 * @description Show a fixed domain extension after the editable name.
 * @tags form, controls
 */
"use client"

import { useId } from "react"
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group"
import { Input } from "@/components/ui/input"

export default function ProjectDomain() {
  const hint = useId()
  return (
    <ButtonGroup className="w-full" aria-label="Project domain">
      <Input
        aria-describedby={hint}
        aria-label="Project domain"
        placeholder="north"
        inputMode="url"
      />
      <ButtonGroupText id={hint}>.studio</ButtonGroupText>
    </ButtonGroup>
  )
}
