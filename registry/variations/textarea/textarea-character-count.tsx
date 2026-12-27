/**
 * @title Textarea with a character counter
 * @description Show how many characters remain under the message limit.
 * @tags form, validation
 */
"use client"

import { Textarea } from "@/registry/components/ui-sdk-textarea"

import * as React from "react"

const maxLength = 280

export default function LimitedMessage() {
  const [value, setValue] = React.useState("")
  const counter = React.useId()

  return (
    <div className="grid w-full max-w-sm gap-1.5">
      <Textarea
        aria-label="Update message"
        aria-describedby={counter}
        maxLength={maxLength}
        placeholder="Write an update"
        value={value}
        onChange={(event) => setValue(event.currentTarget.value)}
      />
      <p id={counter} className="text-xs text-muted-foreground">
        <span className="tabular-nums">{maxLength - value.length}</span>{" "}
        characters remaining
      </p>
    </div>
  )
}
