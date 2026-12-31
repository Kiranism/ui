/**
 * @title Horizontal day picker
 * @description Use the left and right arrow keys to pick a weekday and see available hours.
 * @tags horizontal, scheduling, keyboard
 */
"use client"
import * as React from "react"
import { Listbox, ListboxItem } from "@/registry/components/listbox"

const slots = [
  { day: "Monday", hours: "9 am – 1 pm" },
  { day: "Tuesday", hours: "1 pm – 5 pm" },
  { day: "Wednesday", hours: "Closed" },
  { day: "Thursday", hours: "10 am – 4 pm" },
  { day: "Friday", hours: "8 am – noon" },
]
export default function ListboxHorizontal() {
  const [day, setDay] = React.useState<string | null>("Monday")
  return (
    <div className="grid max-w-full gap-2">
      <Listbox
        aria-label="Office hours by day"
        orientation="horizontal"
        value={day}
        onValueChange={setDay}
        className="border p-1"
      >
        {slots.map((slot) => (
          <ListboxItem
            key={slot.day}
            aria-label={slot.day}
            value={slot.day}
            className="flex-1 justify-center px-2 data-[selected]:bg-primary data-[selected]:text-primary-foreground"
          >
            {slot.day.slice(0, 3)}
          </ListboxItem>
        ))}
      </Listbox>
      <span role="status" className="text-center text-sm text-muted-foreground">
        {day} · {slots.find((s) => s.day === day)?.hours}
      </span>
    </div>
  )
}
