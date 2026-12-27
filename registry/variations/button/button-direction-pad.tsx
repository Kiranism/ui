/**
 * @title Directional pad buttons
 * @description Move a cursor in four directions with named directional buttons.
 * @tags controls, navigation
 */
"use client"

import { Button } from "@/components/ui/button"

import * as React from "react"
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronUpIcon,
} from "lucide-react"

const directions = [
  { label: "Move up", row: 1, column: 2, y: -1, x: 0, icon: ChevronUpIcon },
  { label: "Move left", row: 2, column: 1, y: 0, x: -1, icon: ChevronLeftIcon },
  {
    label: "Move right",
    row: 2,
    column: 3,
    y: 0,
    x: 1,
    icon: ChevronRightIcon,
  },
  { label: "Move down", row: 3, column: 2, y: 1, x: 0, icon: ChevronDownIcon },
]

export default function DirectionPad() {
  const [position, setPosition] = React.useState({ x: 0, y: 0 })

  return (
    <div className="flex items-center gap-4">
      <div
        role="group"
        aria-label="Directional controls"
        className="grid grid-cols-3 gap-1"
      >
        {directions.map((direction) => (
          <Button
            key={direction.label}
            aria-label={direction.label}
            size="icon"
            variant="outline"
            style={{ gridRow: direction.row, gridColumn: direction.column }}
            onClick={() =>
              setPosition((current) => ({
                x: current.x + direction.x,
                y: current.y + direction.y,
              }))
            }
          >
            <direction.icon aria-hidden="true" />
          </Button>
        ))}
      </div>
      <p role="status" className="text-sm text-muted-foreground tabular-nums">
        Position: {position.x}, {position.y}
      </p>
    </div>
  )
}
