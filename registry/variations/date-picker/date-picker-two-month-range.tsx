/**
 * @title Two-month date range picker
 * @description Open two months at once and choose a range across them.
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

const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(new Date(date))

export default function Example() {
  const [value, setValue] = useState<CalendarValue>(null)
  return (
    <div className="w-full max-w-xs">
      <Popover>
        <PopoverTrigger
          render={<Button variant="outline" className="w-full justify-start" />}
        >
          <CalendarIcon aria-hidden="true" />
          {Array.isArray(value) && value.length === 2
            ? value.map(formatDate).join(" – ")
            : "Pick a date range"}
        </PopoverTrigger>
        <PopoverContent
          align="start"
          className="max-h-[70dvh] w-fit max-w-[calc(100vw-2rem)] overflow-auto"
          aria-label="Two-month date range picker"
        >
          <Calendar
            mode="range"
            value={value}
            onValueChange={setValue}
            months={2}
            pageBy="page"
            showOutsideDays={false}
          />
        </PopoverContent>
      </Popover>
    </div>
  )
}
