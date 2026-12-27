"use client"

import * as React from "react"

import {
  WheelPicker,
  WheelPickerGroup,
} from "@/registry/components/wheel-picker"

const hours = Array.from({ length: 12 }, (_, index) => String(index + 1))
const minutes = Array.from({ length: 12 }, (_, index) =>
  String(index * 5).padStart(2, "0")
)

export default function WheelPickerDemo() {
  const [hour, setHour] = React.useState("9")
  const [minute, setMinute] = React.useState("30")
  const [period, setPeriod] = React.useState("AM")
  return (
    <div className="flex flex-col items-center gap-3">
      <WheelPickerGroup aria-label="Report time">
        <WheelPicker
          aria-label="Hour"
          options={hours}
          value={hour}
          onValueChange={setHour}
        />
        <WheelPicker
          aria-label="Minute"
          options={minutes}
          value={minute}
          onValueChange={setMinute}
        />
        <WheelPicker
          aria-label="AM or PM"
          options={["AM", "PM"]}
          value={period}
          onValueChange={setPeriod}
        />
      </WheelPickerGroup>
      <p className="text-sm text-muted-foreground tabular-nums">
        Daily report at {hour}:{minute} {period}
      </p>
    </div>
  )
}
