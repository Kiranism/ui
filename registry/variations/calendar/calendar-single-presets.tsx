/**
 * @title Calendar with date presets
 * @description Apply a preset and navigate to its date while keeping the calendar editable.
 * @tags calendar, date, selection
 */
"use client"

import { useState } from "react"
import type { CalendarValue } from "@ui-sdk/react/calendar"
import { addDays, addMonths, addYears, todayDate } from "@ui-sdk/react/date"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"

const presets = [
  ["Today", (date: string) => date],
  ["Yesterday", (date: string) => addDays(date, -1)],
  ["Last week", (date: string) => addDays(date, -7)],
  ["Last month", (date: string) => addMonths(date, -1)],
  ["Last year", (date: string) => addYears(date, -1)],
] as const

export default function Example() {
  const [month, setMonth] = useState<string>()
  const [value, setValue] = useState<CalendarValue>(null)
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
      <div
        className="grid grid-cols-2 gap-1 sm:grid-cols-1"
        aria-label="Date presets"
        role="group"
      >
        {presets.map(([label, getDate]) => (
          <Button
            key={label}
            size="sm"
            variant="ghost"
            onClick={() => {
              const today = todayDate()
              const date = getDate(today)
              setMonth(date.slice(0, 7))
              setValue(date)
            }}
          >
            {label}
          </Button>
        ))}
      </div>
      <Calendar
        mode="single"
        value={value}
        onValueChange={setValue}
        month={month}
        onMonthChange={setMonth}
      />
    </div>
  )
}
