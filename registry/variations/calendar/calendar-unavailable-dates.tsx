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

export default function BookingCalendar() {
  const today = useSyncExternalStore(subscribe, getToday, getServerToday)
  const reservations = [
    { startsIn: 5, nights: 2 },
    { startsIn: 11, nights: 3 },
    { startsIn: 20, nights: 1 },
  ].map(({ startsIn, nights }) => ({
    from: addDays(today, startsIn),
    to: addDays(today, startsIn + nights - 1),
  }))

  return (
    <Calendar
      mode="range"
      min={addDays(today, 1)}
      unavailable={[{ weekday: [0, 6] }, ...reservations]}
    />
  )
}
