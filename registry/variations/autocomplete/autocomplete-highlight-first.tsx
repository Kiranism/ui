/**
 * @title Autocomplete with first result highlighted
 * @description Highlight the first matching team so Enter can select it without an arrow key.
 * @tags form, search
 */
"use client"

import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
} from "@/registry/components/autocomplete"

const teams = ["Design", "Engineering", "Finance", "Support", "Writing"]

export default function TeamAutocomplete() {
  return (
    <div className="grid w-full max-w-xs gap-1.5">
      <Autocomplete autoHighlight>
        <AutocompleteInput
          aria-label="Search teams"
          placeholder="Search teams"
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
    </div>
  )
}
