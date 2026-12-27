/**
 * @title Split button with a selection popover
 * @description Confirm all, reject all, or choose which booking occurrences to act on.
 * @tags overlay, confirmation
 */
"use client"

import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"

import * as React from "react"
import { CheckboxGroup } from "@ui-sdk/react/checkbox"
import { ChevronDownIcon } from "lucide-react"

import { ButtonGroup } from "@/components/ui/button-group"
import { Checkbox } from "@/components/ui/checkbox"

const bookings = [
  { id: "morning", time: "09:00–09:30" },
  { id: "midday", time: "12:00–12:30" },
  { id: "afternoon", time: "15:00–15:30" },
]

export default function BookingConfirmation() {
  const [open, setOpen] = React.useState(false)
  const [pending, setPending] = React.useState(bookings)
  const [selected, setSelected] = React.useState(bookings.map(({ id }) => id))
  const [message, setMessage] = React.useState("")

  function resolve(ids: string[], action: "confirmed" | "rejected") {
    const remaining = pending.filter(({ id }) => !ids.includes(id))
    setPending(remaining)
    setSelected(remaining.map(({ id }) => id))
    setMessage(
      `${ids.length} ${ids.length === 1 ? "appointment" : "appointments"} ${action}.`
    )
    setOpen(false)
  }

  const all = pending.map(({ id }) => id)

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        <Button
          variant="outline"
          size="sm"
          disabled={!pending.length}
          onClick={() => resolve(all, "rejected")}
        >
          Reject all
        </Button>
        <ButtonGroup aria-label="Booking confirmation">
          <Button
            size="sm"
            disabled={!pending.length}
            onClick={() => resolve(all, "confirmed")}
          >
            Confirm all
          </Button>
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger
              render={
                <Button
                  size="icon-sm"
                  aria-label="Choose appointment times"
                  disabled={!pending.length}
                />
              }
            >
              <ChevronDownIcon aria-hidden="true" />
            </PopoverTrigger>
            <PopoverContent align="end" className="max-w-(--available-width)">
              <PopoverTitle>Respond to appointments</PopoverTitle>
              <PopoverDescription>
                {pending.length} awaiting a response
              </PopoverDescription>
              <CheckboxGroup
                aria-label="Appointment times"
                value={selected}
                onValueChange={setSelected}
                className="grid gap-2"
              >
                {pending.map(({ id, time }) => (
                  <label
                    key={id}
                    className="flex items-center gap-2 tabular-nums"
                  >
                    <Checkbox value={id} aria-label={time} />
                    {time}
                  </label>
                ))}
              </CheckboxGroup>
              <div className="flex flex-wrap justify-end gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  disabled={!selected.length}
                  onClick={() => resolve(selected, "rejected")}
                >
                  Reject selected
                </Button>
                <Button
                  size="sm"
                  disabled={!selected.length}
                  onClick={() => resolve(selected, "confirmed")}
                >
                  Confirm selected
                </Button>
              </div>
            </PopoverContent>
          </Popover>
        </ButtonGroup>
      </div>
      {message && (
        <p role="status" className="text-sm text-muted-foreground">
          {message}
        </p>
      )}
    </div>
  )
}
