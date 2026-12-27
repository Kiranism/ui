/**
 * @title Basic autocomplete
 * @description Suggest team names as someone types in a text field.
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
      <Autocomplete>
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
