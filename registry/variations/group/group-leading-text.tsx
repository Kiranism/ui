/**
 * @title Group with leading text
 * @description Show a fixed protocol before the editable domain.
 * @tags form, controls
 */
"use client"

import { useId } from "react"
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group"
import { Input } from "@/components/ui/input"

export default function ServiceHost() {
  const hint = useId()
  return (
    <ButtonGroup className="w-full" aria-label="Service host">
      <ButtonGroupText id={hint}>https://</ButtonGroupText>
      <Input
        aria-describedby={hint}
        aria-label="Service host"
        placeholder="app.example.org"
        inputMode="url"
      />
    </ButtonGroup>
  )
}
