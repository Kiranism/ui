/**
 * @title Date range calendar
 * @description Choose the start and end of a range.
 * @tags calendar, date, selection
 */
"use client"

import { Calendar } from "@/components/ui/calendar"

export default function Example() {
  return <Calendar mode="range" defaultValue={["2026-10-14", "2026-10-21"]} />
}
