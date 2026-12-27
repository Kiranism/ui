/**
 * @title Combobox with search in the popup
 * @description Show the selected country on a button and move the search field into the popup.
 * @tags form, filter
 */
"use client"

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"

import * as React from "react"
import { keepFocus } from "@ui-sdk/core"
import { SearchIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { InputGroupAddon } from "@/components/ui/input-group"
import { ComboboxValue } from "@/components/ui/combobox"
import { ComboboxTrigger } from "@/components/ui/combobox"

const countries = [
  "Argentina",
  "Brazil",
  "Canada",
  "France",
  "India",
  "Japan",
  "Poland",
  "Sweden",
]

export default function PopupSearchCombobox() {
  const [anchor, setAnchor] = React.useState<HTMLButtonElement | null>(null)
  const [query, setQuery] = React.useState("")

  return (
    <div className="w-full max-w-xs">
      <Combobox
        defaultValue="Canada"
        query={query}
        onQueryChange={setQuery}
        onOpenChange={(open, details) => {
          if (open) setQuery("")
          else if (
            details.reason === "item-press" ||
            details.reason === "escape-key"
          )
            keepFocus(() => anchor ?? undefined)
        }}
      >
        <ComboboxTrigger
          ref={setAnchor}
          aria-label="Country"
          render={
            <Button
              variant="outline"
              className="w-full justify-between font-normal"
            />
          }
        >
          <ComboboxValue>
            {(value) =>
              (typeof value === "string" ? value : undefined) ??
              "Choose a country"
            }
          </ComboboxValue>
        </ComboboxTrigger>
        <ComboboxContent anchor={anchor} aria-label="Country choices">
          <div className="border-b p-2">
            <ComboboxInput
              autoFocus
              showTrigger={false}
              aria-label="Search countries"
              placeholder="Search countries…"
            >
              <InputGroupAddon aria-hidden="true">
                <SearchIcon />
              </InputGroupAddon>
            </ComboboxInput>
          </div>
          <ComboboxEmpty>No countries found.</ComboboxEmpty>
          <ComboboxList>
            {countries.map((item) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            ))}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  )
}
