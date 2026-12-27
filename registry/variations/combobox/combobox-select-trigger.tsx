/**
 * @title Combobox with a select-style trigger
 * @description Open a search popup from a select-style trigger with a stacked chevron icon.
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
import { SearchIcon, ChevronsUpDownIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { InputGroupAddon } from "@/components/ui/input-group"
import { ComboboxValue } from "@/components/ui/combobox"
import { ComboboxTrigger } from "@ui-sdk/react/combobox"

const fruits = [
  "Apple",
  "Apricot",
  "Banana",
  "Cherry",
  "Grape",
  "Orange",
  "Peach",
  "Pear",
]

export default function PopupSearchCombobox() {
  const [anchor, setAnchor] = React.useState<HTMLButtonElement | null>(null)
  const [query, setQuery] = React.useState("")

  return (
    <div className="w-full max-w-xs">
      <Combobox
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
          aria-label="Fruit"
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
              "Choose a fruit"
            }
          </ComboboxValue>
          <ChevronsUpDownIcon aria-hidden="true" />
        </ComboboxTrigger>
        <ComboboxContent anchor={anchor} aria-label="Fruit choices">
          <div className="border-b p-2">
            <ComboboxInput
              autoFocus
              showTrigger={false}
              aria-label="Search fruits"
              placeholder="Search fruits…"
            >
              <InputGroupAddon aria-hidden="true">
                <SearchIcon />
              </InputGroupAddon>
            </ComboboxInput>
          </div>
          <ComboboxEmpty>No fruits found.</ComboboxEmpty>
          <ComboboxList>
            {fruits.map((item) => (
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
