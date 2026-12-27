/**
 * @title Input with a character counter
 * @description Set a maximum length and display the remaining characters as the user types.
 * @tags form, validation
 */
"use client"

import { Input } from "@/components/ui/input"

import * as React from "react"

const maxLength = 14

export default function CodeWithCharacterCount() {
  const [value, setValue] = React.useState("")
  const description = React.useId()

  return (
    <div className="grid w-full max-w-xs gap-1.5">
      <Input
        aria-label="Invite code"
        aria-describedby={description}
        placeholder="Enter invite code"
        maxLength={maxLength}
        value={value}
        onChange={(event) => setValue(event.currentTarget.value)}
      />
      <p id={description} className="text-xs text-muted-foreground">
        <span className="tabular-nums">{maxLength - value.length}</span>{" "}
        characters left
      </p>
    </div>
  )
}
