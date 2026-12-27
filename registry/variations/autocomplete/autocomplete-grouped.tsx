/**
 * @title Grouped
 * @description Suggestions under group labels, like teammates by team.
 * @tags form, assign
 */
"use client"

import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteGroup,
  AutocompleteGroupLabel,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteItemText,
  AutocompleteLabel,
  AutocompleteList,
} from "@/registry/components/autocomplete"

type Group = { type: "group"; label: string; items: string[] }

const teams: Group[] = [
  {
    type: "group",
    label: "Sales",
    items: ["Ava Patel", "Noah Kim", "Mia Garcia"],
  },
  {
    type: "group",
    label: "Support",
    items: ["Liam Chen", "Sofia Rossi", "Ethan Wright"],
  },
  {
    type: "group",
    label: "Engineering",
    items: ["Zoe Martin", "Lucas Silva", "Aria Nguyen"],
  },
]

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
}

export default function AutocompleteGrouped() {
  return (
    <Autocomplete items={teams} openOnFocus>
      <div className="flex w-full max-w-xs flex-col gap-2">
        <AutocompleteLabel>Assign to</AutocompleteLabel>
        <AutocompleteInput
          placeholder="Name or team"
          showTrigger
          triggerLabel="Show teammates"
        />
      </div>
      <AutocompleteContent>
        <AutocompleteEmpty>No teammate found</AutocompleteEmpty>
        <AutocompleteList>
          {(state) =>
            (state.items as (Group | string)[]).map((entry) =>
              typeof entry === "string" ? null : (
                <AutocompleteGroup key={entry.label}>
                  <AutocompleteGroupLabel>{entry.label}</AutocompleteGroupLabel>
                  {entry.items.map((name) => (
                    <AutocompleteItem key={name} value={name}>
                      <span
                        aria-hidden="true"
                        className="flex size-5 shrink-0 items-center justify-center rounded-full bg-muted text-[10px] font-medium text-muted-foreground"
                      >
                        {initials(name)}
                      </span>
                      <AutocompleteItemText />
                    </AutocompleteItem>
                  ))}
                </AutocompleteGroup>
              )
            )
          }
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  )
}
