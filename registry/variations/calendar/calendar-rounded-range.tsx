/**
 * @title Calendar with rounded range endpoints
 * @description Round both selected endpoints and connect them with a continuous range.
 * @tags calendar, date, selection
 */
"use client"

import { Calendar } from "@/components/ui/calendar"

export default function Example() {
  return (
    <Calendar
      mode="range"
      defaultValue={["2026-10-14", "2026-10-17"]}
      className="[--cell-radius:9999px] [&_[data-range-end=true]]:rounded-full [&_[data-range-start=true]]:rounded-full"
    />
  )
}
