/**
 * @title Input group with a character counter
 * @description Count the entered characters and honor the input limit.
 * @tags form, controls
 */
"use client"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/registry/components/input-group-control"
import { useId, useState } from "react"

const limit = 24

export default function AccountHandle() {
  const hint = useId()
  const [username, setUsername] = useState("")
  return (
    <InputGroup>
      <InputGroupAddon aria-hidden="true">@</InputGroupAddon>
      <InputGroupInput
        placeholder="Choose a username"
        aria-label="Username"
        aria-describedby={hint}
        autoComplete="username"
        maxLength={limit}
        value={username}
        onChange={(event) => setUsername(event.currentTarget.value)}
      />
      <InputGroupAddon align="inline-end">
        <output id={hint} className="text-xs tabular-nums" aria-live="off">
          {username.length} / {limit}
        </output>
      </InputGroupAddon>
    </InputGroup>
  )
}
