/**
 * @title Date picker that closes on selection
 * @description Close the popup and return to the trigger once a date is selected.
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
  const [open, setOpen] = useState(false)
  return (
    <div className="w-full max-w-xs">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={<Button variant="outline" className="w-full justify-start" />}
        >
          <CalendarIcon aria-hidden="true" />
          {typeof value === "string" ? formatDate(value) : "Pick a date"}
        </PopoverTrigger>
        <PopoverContent
          align="start"
          className="max-h-[70dvh] w-fit max-w-[calc(100vw-2rem)] overflow-auto"
          aria-label="Date picker that closes on selection"
        >
          <Calendar
            mode="single"
            value={value}
            onValueChange={(next) => {
              setValue(next)
              setOpen(false)
            }}
          />
        </PopoverContent>
      </Popover>
    </div>
  )
}
