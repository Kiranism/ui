/**
 * @title Weekly comparison
 * @description Overlay two weeks of support tickets on the same scale with a legend and totals.
 * @tags dashboard, chart, comparison
 */
"use client"
import { AreaChartCard } from "@/registry/components/area-chart-card"

const data = [
  { day: "Mon", current: 53, previous: 40 },
  { day: "Tue", current: 64, previous: 48 },
  { day: "Wed", current: 42, previous: 62 },
  { day: "Thu", current: 58, previous: 45 },
  { day: "Fri", current: 51, previous: 33 },
  { day: "Sat", current: 21, previous: 29 },
  { day: "Sun", current: 25, previous: 14 },
]
export default function AreaChartCardComparison() {
  return (
    <AreaChartCard
      className="w-full max-w-lg"
      title="Support tickets"
      description="Daily volume by week"
      stacked={false}
      showLegend
      data={data}
      xKey="day"
      config={{
        current: { label: "This week", color: "var(--chart-1)" },
        previous: { label: "Last week", color: "var(--chart-4)" },
      }}
      footer={
        <span className="tabular-nums">
          {data.reduce((sum, d) => sum + d.current, 0)} this week ·{" "}
          {data.reduce((sum, d) => sum + d.previous, 0)} last week
        </span>
      }
    />
  )
}
