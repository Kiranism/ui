/**
 * @title Input group with a search button
 * @description Submit search terms from an integrated button.
 * @tags form, controls
 */
"use client"

import { useState } from "react"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupButton,
} from "@/registry/components/input-group-control"

export default function Example() {
  const [query, setQuery] = useState("")
  return (
    <form
      className="grid w-full max-w-sm gap-2"
      onSubmit={(event) => {
        event.preventDefault()
        setQuery(
          String(new FormData(event.currentTarget).get("query") ?? "").trim()
        )
      }}
    >
      <InputGroup>
        <InputGroupInput
          type="search"
          aria-label="Search query"
          name="query"
          placeholder="Type to search…"
          required
        />
        <InputGroupAddon align="inline-end">
          <InputGroupButton type="submit" variant="secondary">
            Search
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <output className="text-sm text-muted-foreground">
        {query && `Search: ${query}`}
      </output>
    </form>
  )
}
