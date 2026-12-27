/**
 * @title Date picker with presets
 * @description Pick today or a future date from presets or the calendar.
 * @tags calendar, date, selection
 */
"use client"

import { useState } from "react"
import { CalendarIcon } from "lucide-react"
import type { CalendarValue } from "@ui-sdk/react/calendar"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { addDays, todayDate } from "@ui-sdk/react/date"

const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(new Date(date))

const presets = [
  ["Today", 0],
  ["Tomorrow", 1],
  ["In 3 days", 3],
  ["In a week", 7],
] as const

export default function Example() {
  const [value, setValue] = useState<CalendarValue>(null)
  const [month, setMonth] = useState<string>()
  return (
    <div className="w-full max-w-xs">
      <Popover>
        <PopoverTrigger
          render={<Button variant="outline" className="w-full justify-start" />}
        >
          <CalendarIcon aria-hidden="true" />
          {typeof value === "string" ? formatDate(value) : "Pick a date"}
        </PopoverTrigger>
        <PopoverContent
          align="start"
          className="max-h-[70dvh] w-fit max-w-[calc(100vw-2rem)] overflow-auto sm:flex-row"
          aria-label="Date picker with presets"
        >
          <div
            className="grid grid-cols-2 gap-1 sm:flex sm:flex-col sm:border-e sm:pe-2"
            aria-label="Date presets"
            role="group"
          >
            {presets.map(([label, offset]) => (
              <Button
                size="sm"
                variant="ghost"
                key={label}
                onClick={() => {
                  const date = addDays(todayDate(), offset)
                  setValue(date)
                  setMonth(date.slice(0, 7))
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
        </PopoverContent>
      </Popover>
    </div>
  )
}
