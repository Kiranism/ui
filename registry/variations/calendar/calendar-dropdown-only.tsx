/**
 * @title Calendar with dropdown navigation only
 * @description Use month and year dropdowns without navigation arrows.
 * @tags calendar, date, selection
 */
"use client"

import { Calendar } from "@/components/ui/calendar"
import {
  CalendarHeading,
  CalendarMonth,
  CalendarMonthSelect,
  CalendarYearSelect,
} from "@/registry/components/date-picker-calendar"

export default function Example() {
  return (
    <Calendar mode="single" min="1980-07-01">
      <div className="grid gap-2">
        <div className="flex items-center justify-center gap-2">
          <CalendarMonthSelect />
          <CalendarYearSelect />
        </div>
        <CalendarHeading className="sr-only" />
        <CalendarMonth />
      </div>
    </Calendar>
  )
}
