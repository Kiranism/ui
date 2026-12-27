/**
 * @title Group with an add action
 * @description Add a named item from an input joined to a leading button.
 * @tags form, controls
 */
"use client"

import { useState } from "react"
import { PlusIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupSeparator } from "@/components/ui/button-group"
import { Input } from "@/components/ui/input"

export default function Particle() {
  const [submitted, setSubmitted] = useState("")
  return (
    <form
      className="grid gap-2"
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        const value = String(data.get("item") ?? "").trim()
        if (value) setSubmitted(value)
      }}
    >
      <ButtonGroup aria-label="Add item">
        <Button type="submit" aria-label="Add" size="icon" variant="outline">
          <PlusIcon aria-hidden="true" />
        </Button>
        <ButtonGroupSeparator />
        <Input
          name="item"
          required
          aria-label="Item name"
          placeholder="Enter item name"
          type="text"
        />
      </ButtonGroup>
      <output className="text-sm text-muted-foreground">
        {submitted && `Added: ${submitted}`}
      </output>
    </form>
  )
}
