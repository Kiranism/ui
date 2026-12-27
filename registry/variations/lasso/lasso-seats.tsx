/**
 * @title Seat map
 * @description Drag across a row to pick its seats; taken seats are skipped by the rectangle, clicks and keys.
 * @tags booking, grid
 */
"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { Lasso, LassoItem } from "@/registry/components/lasso"

const rows = ["A", "B", "C", "D"]
const seats = rows.flatMap((row) =>
  Array.from({ length: 8 }, (_, index) => `${row}${index + 1}`)
)

export default function LassoSeats() {
  const [taken, setTaken] = React.useState(["A3", "A4", "B5", "C1", "C2", "D7"])
  const [picked, setPicked] = React.useState<string[]>([])
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="h-1.5 rounded-full bg-muted" aria-hidden />
      <Lasso
        aria-label="Seats"
        value={picked}
        onValueChange={setPicked}
        disabled={taken}
        message={(count) => `${count} ${count === 1 ? "seat" : "seats"} picked`}
        className="grid grid-cols-8 gap-1.5 p-1"
      >
        {seats.map((seat) => (
          <LassoItem
            key={seat}
            value={seat}
            aria-label={`Seat ${seat}${taken.includes(seat) ? ", taken" : ""}`}
            className="flex aspect-square items-center justify-center rounded-md border text-[10px] text-muted-foreground tabular-nums data-[selected]:border-primary data-[selected]:bg-primary data-[selected]:text-primary-foreground data-disabled:bg-muted"
          >
            {seat}
          </LassoItem>
        ))}
      </Lasso>
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">
          {picked.length ? picked.join(", ") : "No seats picked"}
        </span>
        <Button
          size="sm"
          disabled={!picked.length}
          onClick={() => {
            setTaken((all) => [...all, ...picked])
            setPicked([])
          }}
        >
          Book {picked.length || ""}
        </Button>
      </div>
    </div>
  )
}
