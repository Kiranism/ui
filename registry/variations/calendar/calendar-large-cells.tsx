/**
 * @title Calendar with large cells
 * @description Increase the day targets on both small and large screens.
 * @tags calendar, date, selection
 */
"use client"

import { Calendar } from "@/components/ui/calendar"

export default function Example() {
  return (
    <Calendar
      mode="single"
      className="[--cell-size:--spacing(10)] sm:[--cell-size:--spacing(11)]"
    />
  )
}
