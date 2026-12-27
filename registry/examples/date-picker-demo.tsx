"use client"

import * as React from "react"

import {
  DatePicker,
  DatePickerContent,
  DatePickerControl,
} from "@/registry/components/date-picker"

export default function DatePickerDemo() {
  const [range, setRange] = React.useState<[string, string] | null>([
    "2026-11-01",
    "2026-11-30",
  ])

  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <span className="text-sm font-medium">Due date</span>
        <DatePicker defaultValue="2026-12-01">
          <DatePickerControl
            clearable
            inputProps={{ "aria-label": "Due date" }}
          />
          <DatePickerContent />
        </DatePicker>
      </div>
      <div className="flex flex-col gap-1.5">
        <span className="text-sm font-medium">Report period</span>
        <DatePicker
          mode="range"
          months={2}
          value={range}
          onValueChange={(value) => setRange(value as [string, string] | null)}
        />
        <p className="text-xs text-muted-foreground">
          {range ? `${range[0]} to ${range[1]}` : "No range selected"}
        </p>
      </div>
    </div>
  )
}
