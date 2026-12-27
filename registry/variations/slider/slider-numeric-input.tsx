/**
 * @title Slider with input
 * @description Keep a numeric input and slider in sync.
 * @tags slider, range, controls
 */
"use client"

import { useState } from "react"
import { Slider } from "@/registry/components/slider-control"
import {
  NumberInput,
  NumberInputGroup,
  NumberInputControl,
} from "@/registry/components/number-input"

export default function SeatsSetting() {
  const [amount, setAmount] = useState(8)
  const limits = { min: 1, max: 40 }
  return (
    <div className="flex items-center gap-3">
      <span className="text-sm">Seats</span>
      <Slider
        {...limits}
        orientation="horizontal"
        thumbLabels={["Seats"]}
        value={amount}
        onValueChange={setAmount}
      />
      <NumberInput
        {...limits}
        value={amount}
        className="w-16 shrink-0"
        onValueChange={(v) => setAmount(v ?? limits.min)}
      >
        <NumberInputGroup>
          <NumberInputControl aria-label="Enter seats" />
        </NumberInputGroup>
      </NumberInput>
    </div>
  )
}
