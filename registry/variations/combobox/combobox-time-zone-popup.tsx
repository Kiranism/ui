/**
 * @title Time zone combobox with popup search
 * @description Keep a button-sized trigger and filter offset-sorted time zones inside its popup.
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
import { useTimeZoneOptions } from "@/registry/lib/time-zone-options"

export default function PopupSearchCombobox() {
  const timeZoneOptions = useTimeZoneOptions()
  const [anchor, setAnchor] = React.useState<HTMLButtonElement | null>(null)
  const [query, setQuery] = React.useState("")

  return (
    <div className="w-full max-w-xs">
      <Combobox
        items={timeZoneOptions}
        autoHighlight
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
          aria-label="Time zone"
          render={
            <Button
              variant="outline"
              className="w-full justify-between font-normal"
            />
          }
        >
          <ComboboxValue>
            {(value) =>
              timeZoneOptions.find((zone) => zone.value === value)?.label ??
              "Choose a time zone"
            }
          </ComboboxValue>
        </ComboboxTrigger>
        <ComboboxContent anchor={anchor} aria-label="Time zone choices">
          <div className="border-b p-2">
            <ComboboxInput
              autoFocus
              showTrigger={false}
              aria-label="Search time zones"
              placeholder="Search time zones…"
            >
              <InputGroupAddon aria-hidden="true">
                <SearchIcon />
              </InputGroupAddon>
            </ComboboxInput>
          </div>
          <ComboboxEmpty>No time zones found.</ComboboxEmpty>
          <ComboboxList>
            {timeZoneOptions.map(({ value, label }) => (
              <ComboboxItem key={value} value={value} label={label}>
                {label}
              </ComboboxItem>
            ))}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  )
}
