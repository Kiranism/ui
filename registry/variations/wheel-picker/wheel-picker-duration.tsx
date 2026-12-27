/**
 * @title Snooze duration
 * @description An amount and a unit on two wheels, where units that don't fit the amount are turned off.
 * @tags time, mobile
 */
"use client"

import * as React from "react"

import {
  WheelPicker,
  WheelPickerGroup,
} from "@/registry/components/wheel-picker"

const amounts = Array.from({ length: 30 }, (_, index) => String(index + 1))

export default function WheelPickerDuration() {
  const [amount, setAmount] = React.useState("2")
  const [unit, setUnit] = React.useState("hours")
  const many = Number(amount) > 1
  // Snoozes stop at 2 weeks.
  const units = [
    { value: "minutes", label: many ? "minutes" : "minute" },
    { value: "hours", label: many ? "hours" : "hour" },
    { value: "days", label: many ? "days" : "day" },
    {
      value: "weeks",
      label: many ? "weeks" : "week",
      disabled: Number(amount) > 2,
    },
  ]
  return (
    <div className="flex flex-col items-center gap-3">
      <WheelPickerGroup aria-label="Snooze for" className="w-56">
        <WheelPicker
          aria-label="Amount"
          options={amounts}
          value={amount}
          onValueChange={setAmount}
          className="flex-1"
        />
        <WheelPicker
          aria-label="Unit"
          options={units}
          value={unit}
          onValueChange={setUnit}
          className="flex-[1.5]"
        />
      </WheelPickerGroup>
      <p className="text-sm text-muted-foreground">
        Snoozed for {amount} {units.find((u) => u.value === unit)?.label}
      </p>
    </div>
  )
}
