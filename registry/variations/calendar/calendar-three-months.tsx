/**
 * @title Three-month range calendar
 * @description Choose a range across three months and page three months at a time.
 * @tags calendar, date, selection
 */
"use client"

import { Calendar } from "@/components/ui/calendar"

export default function Example() {
  return (
    <Calendar
      mode="range"
      months={3}
      pageBy="page"
      showOutsideDays={false}
      defaultValue={["2026-10-14", "2026-12-01"]}
      className="[&_table+table]:border-t lg:[&_table+table]:border-s lg:[&_table+table]:border-t-0 [&>div]:gap-8 max-lg:[&>div]:flex-col lg:[&>div]:flex-row"
    />
  )
}
