/**
 * @title Range calendar with date presets
 * @description Apply a preset and navigate to its date while keeping the calendar editable.
 * @tags calendar, date, selection
 */
"use client"

import { useState } from "react"
import type { CalendarValue } from "@ui-sdk/react/calendar"
import {
  addDays,
  addMonths,
  endOfMonth,
  startOfMonth,
  todayDate,
} from "@ui-sdk/react/date"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"

const presets: { label: string; range: (today: string) => [string, string] }[] =
  [
    { label: "Today", range: (today) => [today, today] },
    {
      label: "Yesterday",
      range: (today) => {
        const previous = addDays(today, -1)
        return [previous, previous]
      },
    },
    { label: "Last 7 days", range: (today) => [addDays(today, -6), today] },
    { label: "Last 30 days", range: (today) => [addDays(today, -29), today] },
    { label: "Month to date", range: (today) => [startOfMonth(today), today] },
    {
      label: "Last month",
      range: (today) => {
        const previous = addMonths(today, -1)
        return [startOfMonth(previous), endOfMonth(previous)]
      },
    },
    {
      label: "Year to date",
      range: (today) => [`${today.slice(0, 4)}-01-01`, today],
    },
    {
      label: "Last year",
      range: (today) => {
        const year = Number(today.slice(0, 4)) - 1
        return [`${year}-01-01`, `${year}-12-31`]
      },
    },
  ]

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
        {presets.map(({ label, range }) => (
          <Button
            key={label}
            size="sm"
            variant="ghost"
            onClick={() => {
              const today = todayDate()
              const dates = range(today)
              setMonth(dates[1].slice(0, 7))
              setValue(dates)
            }}
          >
            {label}
          </Button>
        ))}
      </div>
      <Calendar
        mode="range"
        value={value}
        onValueChange={setValue}
        month={month}
        onMonthChange={setMonth}
      />
    </div>
  )
}
