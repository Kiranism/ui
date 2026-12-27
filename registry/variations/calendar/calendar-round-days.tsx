/**
 * @title Calendar with round day buttons
 * @description Style the date targets and single selection as circles.
 * @tags calendar, date, selection
 */
"use client"

import { Calendar } from "@/components/ui/calendar"

export default function Example() {
  return (
    <Calendar
      mode="single"
      className="[--cell-radius:9999px]"
      defaultValue="2026-10-14"
    />
  )
}
