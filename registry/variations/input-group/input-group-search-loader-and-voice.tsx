/**
 * @title Input group with loading and voice
 * @description Show search loading feedback and offer voice input.
 * @tags form, controls
 */
"use client"

import { useEffect, useState } from "react"
import { LoaderCircleIcon, SearchIcon } from "lucide-react"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/registry/components/input-group-control"
import { VoiceInputButton } from "@/registry/components/voice-input-button"

export default function Example() {
  const [query, setQuery] = useState("")
  const [settled, setSettled] = useState("")
  const loading = query.trim() !== settled
  useEffect(() => {
    const timer = setTimeout(() => setSettled(query.trim()), 400)
    return () => clearTimeout(timer)
  }, [query])
  return (
    <div className="grid w-full max-w-sm gap-2">
      <InputGroup aria-busy={loading}>
        <InputGroupAddon>
          {loading ? (
            <LoaderCircleIcon aria-hidden="true" className="animate-spin" />
          ) : (
            <SearchIcon aria-hidden="true" />
          )}
        </InputGroupAddon>
        <InputGroupInput
          type="search"
          aria-label="Search"
          value={query}
          onChange={(event) => setQuery(event.currentTarget.value)}
          placeholder="Search…"
        />
        <InputGroupAddon align="inline-end">
          <VoiceInputButton label="Voice search" onText={setQuery} />
        </InputGroupAddon>
      </InputGroup>
      <output className="text-xs text-muted-foreground">
        {loading ? "Searching…" : settled && `Search: ${settled}`}
      </output>
    </div>
  )
}
