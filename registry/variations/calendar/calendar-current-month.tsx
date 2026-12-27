/**
 * @title Calendar with a current month button
 * @description Return to the current month while keeping the selected date.
 * @tags calendar, date, selection
 */
"use client"

import type { CalendarValue } from "@ui-sdk/react/calendar"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { todayDate } from "@ui-sdk/react/date"
import { Calendar } from "@/components/ui/calendar"

export default function Example() {
  const [month, setMonth] = useState("2026-09")
  const [value, setValue] = useState<CalendarValue>("2026-09-16")
  return (
    <div className="grid justify-items-start gap-2">
      <Calendar
        mode="single"
        value={value}
        month={month}
        onValueChange={setValue}
        onMonthChange={setMonth}
      />
      <Button
        size="sm"
        variant="outline"
        onClick={() => {
          const today = todayDate()
          setMonth(today.slice(0, 7))
        }}
      >
        Current month
      </Button>
    </div>
  )
}
