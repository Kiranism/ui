/**
 * @title Basic date picker
 * @description Pick a single date from a button-triggered calendar.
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
          {typeof value === "string" ? formatDate(value) : "Pick a date"}
        </PopoverTrigger>
        <PopoverContent
          align="start"
          className="max-h-[70dvh] w-fit max-w-[calc(100vw-2rem)] overflow-auto"
          aria-label="Basic date picker"
        >
          <Calendar mode="single" value={value} onValueChange={setValue} />
        </PopoverContent>
      </Popover>
    </div>
  )
}
