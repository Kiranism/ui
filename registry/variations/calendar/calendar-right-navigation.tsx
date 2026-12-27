/**
 * @title Calendar with right-aligned navigation
 * @description Group the navigation arrows on the right and align the month label left.
 * @tags calendar, date, selection
 */
"use client"

import { Calendar } from "@/components/ui/calendar"

export default function Example() {
  return (
    <Calendar
      mode="single"
      className="[&_:has(>[data-slot=calendar-next])]:justify-end [&_caption>div]:justify-start [&_caption>div]:ps-0 [&_caption>div]:pe-[calc(2*var(--cell-size))]"
    />
  )
}
