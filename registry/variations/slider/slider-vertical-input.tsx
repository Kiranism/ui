/**
 * @title Vertical slider with input
 * @description Pair a numeric input with a vertical slider.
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

export default function GainSetting() {
  const [amount, setAmount] = useState(-3)
  const limits = { min: -12, max: 12 }
  return (
    <div className="grid justify-items-center gap-2">
      <span className="text-sm">Gain</span>
      <Slider
        {...limits}
        orientation="vertical"
        thumbLabels={["Gain"]}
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
          <NumberInputControl aria-label="Enter gain" />
        </NumberInputGroup>
      </NumberInput>
    </div>
  )
}
