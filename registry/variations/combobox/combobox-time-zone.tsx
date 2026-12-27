/**
 * @title Time zone combobox
 * @description Type to filter named time zones sorted by their GMT offset.
 * @tags form, scheduling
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

import { useTimeZoneOptions } from "@/registry/lib/time-zone-options"

export default function SearchTimeZones() {
  const timeZoneOptions = useTimeZoneOptions()
  return (
    <div className="w-full max-w-xs">
      <Combobox
        autoHighlight
        items={timeZoneOptions}
        defaultValue="Europe/London"
      >
        <ComboboxInput
          aria-label="Time zone"
          placeholder="Search time zones"
          showTrigger={false}
        />
        <ComboboxContent>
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
