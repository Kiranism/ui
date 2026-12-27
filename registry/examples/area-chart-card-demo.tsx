"use client"

import { type ChartConfig } from "@/components/ui/chart"
import { AreaChartCard } from "@/registry/components/area-chart-card"

const data = [
  { month: "January", desktop: 186, mobile: 80 },
  { month: "February", desktop: 305, mobile: 200 },
  { month: "March", desktop: 237, mobile: 120 },
  { month: "April", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "June", desktop: 214, mobile: 140 },
]

const config = {
  desktop: { label: "Desktop", color: "var(--chart-1)" },
  mobile: { label: "Mobile", color: "var(--chart-2)" },
} satisfies ChartConfig

export default function AreaChartCardDemo() {
  return (
    <AreaChartCard
      className="w-full"
      title="Visitors"
      description="January to June 2026"
      data={data}
      config={config}
      xKey="month"
      xTickFormatter={(value) => value.slice(0, 3)}
      showLegend
    />
  )
}
