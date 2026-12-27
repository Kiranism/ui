/**
 * @title Calendar with a 24-hour time autocomplete
 * @description Type a 24-hour time or choose a quarter-hour suggestion while keeping the selected date.
 * @tags calendar, date, selection
 */
"use client"

import { useState } from "react"
import { ClockIcon } from "lucide-react"
import { Calendar } from "@/components/ui/calendar"
import {
  Autocomplete,
  AutocompleteInput,
  AutocompleteContent,
  AutocompleteList,
} from "@/registry/components/autocomplete"
import { InputGroupAddon } from "@/registry/components/input-group-control"

const times = Array.from(
  { length: 96 },
  (_, index) =>
    `${String(Math.floor(index / 4)).padStart(2, "0")}:${String((index % 4) * 15).padStart(2, "0")}`
)
const timePattern = /^([01]\d|2[0-3]):[0-5]\d$/

export default function Example() {
  const [date, setDate] = useState("2026-10-16")
  const [time, setTime] = useState("12:00")
  const validTime = timePattern.test(time)
  return (
    <div className="grid w-fit gap-2">
      <Calendar
        mode="single"
        value={date}
        onValueChange={(next) => {
          if (typeof next === "string") setDate(next)
        }}
      />
      <Autocomplete
        items={times}
        value={time}
        onValueChange={setTime}
        autoHighlight
        openOnFocus
        filter={(item, query) => {
          const normalized = query.replace(":", "")
          return !query || item.value.replace(":", "").startsWith(normalized)
        }}
      >
        <AutocompleteInput
          aria-label="Enter time"
          aria-invalid={time.length === 5 && !validTime}
          placeholder="HH:mm"
          inputMode="numeric"
          maxLength={5}
          onBlur={() => {
            const match = /^(\d{1,2}):?(\d{2})$/.exec(time)
            if (match) {
              const candidate = `${match[1].padStart(2, "0")}:${match[2]}`
              if (timePattern.test(candidate)) setTime(candidate)
            }
          }}
        >
          <InputGroupAddon aria-hidden="true">
            <ClockIcon />
          </InputGroupAddon>
        </AutocompleteInput>
        <AutocompleteContent>
          <AutocompleteList />
        </AutocompleteContent>
      </Autocomplete>
      <output className="text-xs text-muted-foreground">
        {validTime ? `${date} at ${time}` : "Enter a time from 00:00 to 23:59."}
      </output>
    </div>
  )
}
