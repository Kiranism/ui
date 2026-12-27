/**
 * @title Group with a text button
 * @description Submit an email address from an attached Subscribe button.
 * @tags form, controls
 */
"use client"

import { useState } from "react"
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
        const value = String(data.get("email") ?? "").trim()
        if (value) setSubmitted(value)
      }}
    >
      <ButtonGroup aria-label="Email subscription">
        <Input
          name="email"
          required
          aria-label="Email"
          placeholder="Email"
          type="email"
        />
        <ButtonGroupSeparator />
        <Button type="submit" variant="outline">
          Subscribe
        </Button>
      </ButtonGroup>
      <output className="text-sm text-muted-foreground">
        {submitted && `Subscribed: ${submitted}`}
      </output>
    </form>
  )
}
