/**
 * @title Labeled date picker with searchable navigation
 * @description Choose a start date after searching for a month or year.
 * @tags calendar, date, selection
 */
"use client"

import { useId, useState } from "react"
import { CalendarIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Field, FieldLabel } from "@/components/ui/field"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { CalendarNavigation } from "@/registry/components/calendar-navigation"
import { formatDate } from "@ui-sdk/react/date"

export default function Example() {
  const id = useId()
  const [date, setDate] = useState<string | null>(null)
  return (
    <Field className="max-w-xs">
      <FieldLabel htmlFor={id}>Start date</FieldLabel>
      <Popover>
        <PopoverTrigger
          id={id}
          render={<Button variant="outline" className="justify-start" />}
        >
          <CalendarIcon aria-hidden="true" />
          {date
            ? formatDate(date, "en-US", { dateStyle: "medium" })
            : "Pick a date"}
        </PopoverTrigger>
        <PopoverContent
          align="start"
          className="w-fit"
          aria-label="Choose start date"
        >
          <CalendarNavigation
            searchable
            minYear={1900}
            maxYear={2030}
            value={date}
            onValueChange={(next) => {
              if (typeof next === "string") setDate(next)
            }}
          />
        </PopoverContent>
      </Popover>
    </Field>
  )
}
