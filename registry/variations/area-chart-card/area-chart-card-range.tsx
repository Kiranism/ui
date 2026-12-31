/**
 * @title Orders by date range
 * @description Switch between seven and fourteen days and recalculate the total for the visible dates.
 * @tags dashboard, chart, date-range
 */
"use client"
import * as React from "react"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/components/segmented-control"
import { AreaChartCard } from "@/registry/components/area-chart-card"

const days = [44, 60, 53, 72, 65, 92, 84, 57, 69, 80, 67, 88, 93, 104].map(
  (orders, index) => ({ date: "Jun " + (index + 1), orders })
)
export default function AreaChartCardRange() {
  const [range, setRange] = React.useState(7)
  const data = days.slice(-range)
  return (
    <AreaChartCard
      title="Orders"
      className="w-full max-w-lg"
      chartClassName="h-44"
      description={data[0].date + " – " + data.at(-1)?.date}
      action={
        <SegmentedControl
          size="sm"
          aria-label="Order history"
          value={String(range)}
          onValueChange={(next) => {
            if (next) setRange(Number(next))
          }}
        >
          {[7, 14].map((n) => (
            <SegmentedControlItem
              key={n}
              value={String(n)}
              aria-label={n + " days"}
            >
              {n}d
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      }
      data={data}
      xKey="date"
      config={{ orders: { label: "Orders", color: "var(--chart-1)" } }}
      footer={
        <span role="status" className="tabular-nums">
          {data.reduce((sum, day) => sum + day.orders, 0)} orders in {range}{" "}
          days
        </span>
      }
    />
  )
}
