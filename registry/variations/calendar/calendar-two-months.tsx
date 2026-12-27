/**
 * @title Two-month range calendar
 * @description Choose a range across two months and page two months at a time.
 * @tags calendar, date, selection
 */
"use client"

import { Calendar } from "@/components/ui/calendar"

export default function Example() {
  return (
    <Calendar
      mode="range"
      months={2}
      pageBy="page"
      showOutsideDays={false}
      defaultValue={["2026-10-14", "2026-11-08"]}
      className="[&_table+table]:border-t md:[&_table+table]:border-s md:[&_table+table]:border-t-0 [&>div]:gap-8"
    />
  )
}
