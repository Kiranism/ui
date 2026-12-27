/**
 * @title Price range slider
 * @description Show both prices while adjusting the range.
 * @tags slider, range, controls
 */
"use client"

import { useState } from "react"
import { Slider } from "@/registry/components/slider-control"

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
})
export default function ProjectBudget() {
  const [budget, setBudget] = useState([500, 2000])
  return (
    <div className="grid gap-1">
      <div className="flex justify-between text-sm">
        Budget
        <output className="font-medium tabular-nums">
          {budget.map((n) => usd.format(n)).join(" – ")}
        </output>
      </div>
      <Slider
        min={0}
        max={5000}
        step={50}
        value={budget}
        thumbLabels={["Minimum price", "Maximum price"]}
        onValueChange={setBudget}
      />
    </div>
  )
}
