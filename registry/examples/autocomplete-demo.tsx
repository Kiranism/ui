"use client"

import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteItemText,
  AutocompleteLabel,
  AutocompleteList,
} from "@/registry/components/autocomplete"

const companies = [
  "Acme Robotics",
  "Bluebird Logistics",
  "Cobalt Health",
  "Driftwood Studio",
  "Evergreen Energy",
  "Fieldstone Capital",
  "Granite Systems",
  "Harbor Analytics",
  "Ironclad Security",
  "Juniper Labs",
]

export default function AutocompleteDemo() {
  return (
    <Autocomplete defaultValue="">
      <div className="flex w-full max-w-xs flex-col gap-2">
        <AutocompleteLabel>Company</AutocompleteLabel>
        <AutocompleteInput
          placeholder="Search or type a new one"
          showClear
          showTrigger
          clearLabel="Clear company"
          triggerLabel="Show companies"
        />
      </div>
      <AutocompleteContent>
        <AutocompleteEmpty>
          No match. The name you typed is kept.
        </AutocompleteEmpty>
        <AutocompleteList>
          {companies.map((company) => (
            <AutocompleteItem key={company} value={company}>
              <AutocompleteItemText />
            </AutocompleteItem>
          ))}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  )
}
