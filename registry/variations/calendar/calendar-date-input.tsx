/**
 * @title Calendar with date input
 * @description Keep a native date field and calendar selection in sync.
 * @tags calendar, date, selection
 */
"use client"

import { useId, useState } from "react"
import { Calendar } from "@/components/ui/calendar"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function Example() {
  const id = useId()
  const [date, setDate] = useState<string | null>("2026-10-16")
  const [month, setMonth] = useState("2026-10")
  return (
    <div className="grid gap-2">
      <Calendar
        mode="single"
        month={month}
        onMonthChange={setMonth}
        value={date}
        onValueChange={(next) => {
          if (typeof next === "string") {
            setDate(next)
            setMonth(next.slice(0, 7))
          }
        }}
      />
      <Field orientation="horizontal">
        <FieldLabel htmlFor={id}>Enter date</FieldLabel>
        <Input
          id={id}
          type="date"
          value={date ?? ""}
          onChange={(event) => {
            const next = event.target.value
            setDate(next || null)
            if (next) setMonth(next.slice(0, 7))
          }}
        />
      </Field>
    </div>
  )
}
