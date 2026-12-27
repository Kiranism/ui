/**
 * @title Calendar with unavailable dates
 * @description Exclude past dates, weekends, and booked dates from an available range.
 * @tags calendar, date, selection
 */
"use client"

import { useSyncExternalStore } from "react"
import { addDays, todayDate } from "@ui-sdk/react/date"
import { Calendar } from "@/components/ui/calendar"

const subscribe = () => () => {}
const getToday = () => todayDate()
const getServerToday = () => "2026-10-14"

export default function Example() {
  const today = useSyncExternalStore(subscribe, getToday, getServerToday)
  return (
    <Calendar
      mode="range"
      min={addDays(today, 1)}
      unavailable={[
        { weekday: [0, 6] },
        { from: addDays(today, 14), to: addDays(today, 16) },
        { from: addDays(today, 23), to: addDays(today, 24) },
      ]}
    />
  )
}
