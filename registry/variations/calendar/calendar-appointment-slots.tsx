/**
 * @title Appointment calendar
 * @description Choose a day and one available half-hour appointment slot.
 * @tags calendar, date, selection
 */
"use client"

import { useState, useSyncExternalStore } from "react"
import { todayDate } from "@ui-sdk/react/date"
import { Calendar } from "@/components/ui/calendar"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

const slots = Array.from(
  { length: 18 },
  (_, index) =>
    `${String(9 + Math.floor(index / 2)).padStart(2, "0")}:${index % 2 ? "30" : "00"}`
)
const unavailable = new Set(["09:00", "09:30", "12:00", "14:30", "15:00"])
const label = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  day: "numeric",
  timeZone: "UTC",
})
const subscribe = () => () => {}
const serverToday = () => "2026-10-14"

export default function Example() {
  const today = useSyncExternalStore(subscribe, todayDate, serverToday)
  const [selectedDate, setSelectedDate] = useState<string>()
  const [time, setTime] = useState<string[]>([])
  const date = selectedDate ?? today
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Calendar
        mode="single"
        min={today}
        value={date}
        onValueChange={(next) => {
          if (typeof next === "string") {
            setSelectedDate(next)
            setTime([])
          }
        }}
      />
      <div className="grid content-start gap-2 border-t pt-2 sm:border-s sm:border-t-0 sm:ps-3">
        <p className="text-sm font-medium">{label.format(new Date(date))}</p>
        <ToggleGroup
          variant="outline"
          aria-label="Appointment times"
          value={time}
          onValueChange={setTime}
          className="grid max-h-52 grid-cols-2 gap-1 overflow-y-auto sm:grid-cols-1"
        >
          {slots.map((slot) => (
            <ToggleGroupItem
              className="rounded-md! border!"
              key={slot}
              value={slot}
              disabled={unavailable.has(slot)}
            >
              {slot}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
    </div>
  )
}
