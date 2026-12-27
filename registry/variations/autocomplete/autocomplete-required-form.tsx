/**
 * @title Required autocomplete in a form
 * @description Submit a team name using suggestions or free text and reject empty values.
 * @tags form, validation
 */
"use client"

import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteLabel,
  AutocompleteList,
} from "@/registry/components/autocomplete"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { FieldError } from "@/components/ui/field"

const teams = ["Design", "Engineering", "Finance", "Support", "Writing"]

export default function TeamAutocompleteForm() {
  const [error, setError] = React.useState(false)
  const [saved, setSaved] = React.useState("")
  const errorId = React.useId()

  return (
    <form
      className="grid w-full max-w-xs gap-3"
      onSubmit={(event) => {
        event.preventDefault()
        const team = String(
          new FormData(event.currentTarget).get("team")
        ).trim()
        setError(!team)
        if (team) setSaved(team)
      }}
    >
      <Autocomplete
        name="team"
        required
        onValueChange={(value) => {
          if (value.trim()) setError(false)
        }}
      >
        <AutocompleteLabel>Team name</AutocompleteLabel>
        <AutocompleteInput
          placeholder="Choose or type a team"
          aria-invalid={error || undefined}
          aria-describedby={error ? errorId : undefined}
          onInvalid={() => setError(true)}
        />

        <AutocompleteContent>
          <AutocompleteEmpty>No matching teams.</AutocompleteEmpty>
          <AutocompleteList>
            {teams.map((team) => (
              <AutocompleteItem key={team} value={team}>
                {team}
              </AutocompleteItem>
            ))}
          </AutocompleteList>
        </AutocompleteContent>
      </Autocomplete>
      {error && <FieldError id={errorId}>Enter a team name.</FieldError>}
      <Button type="submit" size="sm" className="justify-self-start">
        Save team
      </Button>
      {saved && (
        <p role="status" className="text-sm text-muted-foreground">
          Saved team: {saved}
        </p>
      )}
    </form>
  )
}
