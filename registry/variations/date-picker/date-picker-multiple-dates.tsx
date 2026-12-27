/**
 * @title Multiple dates picker
 * @description Select several dates and show the first three with an overflow count.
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
import { Badge } from "@/components/ui/badge"

const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(new Date(date))

export default function Example() {
  const [value, setValue] = useState<CalendarValue>(null)
  const dates = Array.isArray(value) ? value : []
  return (
    <div className="w-full max-w-xs">
      <Popover>
        <PopoverTrigger
          render={
            <Button
              variant="outline"
              className="h-auto min-h-8 w-full flex-wrap justify-start"
            />
          }
        >
          <CalendarIcon aria-hidden="true" />
          {dates.length
            ? dates.slice(0, 3).map((date) => (
                <Badge key={date} variant="secondary">
                  {formatDate(date)}
                </Badge>
              ))
            : "Pick dates"}
          {dates.length > 3 && (
            <Badge variant="secondary">+{dates.length - 3}</Badge>
          )}
        </PopoverTrigger>
        <PopoverContent
          align="start"
          className="max-h-[70dvh] w-fit max-w-[calc(100vw-2rem)] overflow-auto"
          aria-label="Multiple dates picker"
        >
          <Calendar mode="multiple" value={value} onValueChange={setValue} />
        </PopoverContent>
      </Popover>
    </div>
  )
}
