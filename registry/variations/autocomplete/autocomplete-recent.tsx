/**
 * @title Search with recent searches
 * @description Recent searches on focus, all topics once you type, and Enter or a pick runs the search.
 * @tags search, command
 */
"use client"

import * as React from "react"
import { ClockIcon, SearchIcon } from "lucide-react"

import { InputGroupAddon } from "@/registry/components/input-group-control"
import { Kbd } from "@/components/ui/kbd"
import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteGroup,
  AutocompleteGroupLabel,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteItemIcon,
  AutocompleteItemText,
  AutocompleteList,
} from "@/registry/components/autocomplete"

type Group = { type: "group"; label: string; items: string[] }

const topics = [
  "Overdue invoices",
  "Open deals over $50k",
  "Churned customers",
  "Refunds this month",
  "New sign-ups",
  "Failed payments",
  "Trials ending soon",
  "Top accounts by revenue",
]

export default function AutocompleteRecent() {
  const [recent, setRecent] = React.useState([
    "Overdue invoices",
    "Failed payments",
  ])
  const [searched, setSearched] = React.useState<string | null>(null)
  const emptyItems: Group[] = [
    { type: "group", label: "Recent searches", items: recent },
  ]

  return (
    <form
      role="search"
      className="flex w-full max-w-sm flex-col gap-2"
      onSubmit={(event) => event.preventDefault()}
    >
      <Autocomplete
        items={topics}
        emptyItems={emptyItems}
        openOnFocus
        submitOnSelect
        onSubmit={(value) => {
          if (!value.trim()) return
          setSearched(value)
          setRecent((list) =>
            [value, ...list.filter((item) => item !== value)].slice(0, 4)
          )
        }}
      >
        <AutocompleteInput
          type="search"
          aria-label="Search"
          placeholder="Search"
        >
          <InputGroupAddon>
            <SearchIcon aria-hidden="true" />
          </InputGroupAddon>
          <InputGroupAddon align="inline-end">
            <Kbd>/</Kbd>
          </InputGroupAddon>
        </AutocompleteInput>
        <AutocompleteContent>
          <AutocompleteEmpty>Press Enter to search for it</AutocompleteEmpty>
          <AutocompleteList>
            {(state) =>
              (state.items as (Group | string)[]).map((entry) =>
                typeof entry === "string" ? (
                  <AutocompleteItem key={entry} value={entry}>
                    <AutocompleteItemIcon>
                      <SearchIcon />
                    </AutocompleteItemIcon>
                    <AutocompleteItemText />
                  </AutocompleteItem>
                ) : (
                  <AutocompleteGroup key={entry.label}>
                    <AutocompleteGroupLabel>
                      {entry.label}
                    </AutocompleteGroupLabel>
                    {entry.items.map((item) => (
                      <AutocompleteItem key={item} value={item}>
                        <AutocompleteItemIcon>
                          <ClockIcon />
                        </AutocompleteItemIcon>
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
      <p aria-live="polite" className="text-sm text-muted-foreground">
        {searched ? (
          <>
            Searched <span className="text-foreground">{searched}</span>
          </>
        ) : (
          "Focus the field to see recent searches"
        )}
      </p>
    </form>
  )
}
