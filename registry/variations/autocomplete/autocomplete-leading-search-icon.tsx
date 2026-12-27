/**
 * @title Autocomplete with a search icon
 * @description Place a search icon inside the suggestion field before the input text.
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
import { SearchIcon } from "lucide-react"

import { InputGroupAddon } from "@/registry/components/input-group-control"

const teams = ["Design", "Engineering", "Finance", "Support", "Writing"]

export default function TeamAutocomplete() {
  return (
    <div className="grid w-full max-w-xs gap-1.5">
      <Autocomplete>
        <AutocompleteInput aria-label="Search teams" placeholder="Search teams">
          <InputGroupAddon aria-hidden="true">
            <SearchIcon />
          </InputGroupAddon>
        </AutocompleteInput>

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
