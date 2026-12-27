/**
 * @title Calendar with time input
 * @description Choose a date and keep the selected time when changing days.
 * @tags calendar, date, selection
 */
"use client"

import { useId, useState } from "react"
import { Calendar } from "@/components/ui/calendar"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function Example() {
  const id = useId()
  const [date, setDate] = useState("2026-10-16")
  const [time, setTime] = useState("12:00")
  return (
    <div className="grid gap-2">
      <Calendar
        mode="single"
        value={date}
        onValueChange={(next) => {
          if (typeof next === "string") setDate(next)
        }}
      />
      <Field orientation="horizontal">
        <FieldLabel htmlFor={id}>Enter time</FieldLabel>
        <Input
          id={id}
          type="time"
          value={time}
          onChange={(event) => setTime(event.target.value)}
        />
      </Field>
      <output className="text-xs text-muted-foreground">
        {time ? `${date} at ${time}` : date}
      </output>
    </div>
  )
}
