/**
 * @title Date picker with a select-style trigger
 * @description Use a compact date trigger with a chevron and placeholder.
 * @tags calendar, date, selection
 */
"use client"

import { useState } from "react"
import { ChevronDownIcon } from "lucide-react"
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
          render={
            <Button variant="outline" className="w-full justify-between" />
          }
        >
          {typeof value === "string" ? formatDate(value) : "Pick a date"}
          <ChevronDownIcon aria-hidden="true" />
        </PopoverTrigger>
        <PopoverContent
          align="start"
          className="max-h-[70dvh] w-fit max-w-[calc(100vw-2rem)] overflow-auto"
          aria-label="Date picker with a select-style trigger"
        >
          <Calendar mode="single" value={value} onValueChange={setValue} />
        </PopoverContent>
      </Popover>
    </div>
  )
}
