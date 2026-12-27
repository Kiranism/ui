/**
 * @title Multiple-date calendar
 * @description Pick and deselect several independent dates.
 * @tags calendar, date, selection
 */
"use client"

import { Calendar } from "@/components/ui/calendar"

export default function Example() {
  return (
    <Calendar
      mode="multiple"
      defaultValue={["2026-10-03", "2026-10-11", "2026-10-17", "2026-10-23"]}
    />
  )
}
