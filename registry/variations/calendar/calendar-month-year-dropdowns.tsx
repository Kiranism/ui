/**
 * @title Calendar with month and year dropdowns
 * @description Jump directly to a month and year within the allowed dates.
 * @tags calendar, date, selection
 */
"use client"

import { Calendar } from "@/components/ui/calendar"

export default function Example() {
  return (
    <Calendar
      mode="single"
      captionLayout="dropdown"
      min="1930-01-01"
      max="2030-12-31"
    />
  )
}
