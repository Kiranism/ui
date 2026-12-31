/**
 * @title Stacked subscription revenue
 * @description Show how monthly recurring revenue is split between three plans with the latest total.
 * @tags dashboard, chart, stacked
 */
"use client"
import { AreaChartCard } from "@/registry/components/area-chart-card"

const data = [
  { month: "Jan", starter: 3200, team: 6100, business: 1800 },
  { month: "Feb", starter: 3700, team: 5700, business: 2500 },
  { month: "Mar", starter: 4200, team: 6200, business: 2800 },
  { month: "Apr", starter: 3800, team: 7900, business: 3600 },
  { month: "May", starter: 4300, team: 8100, business: 3100 },
  { month: "Jun", starter: 4500, team: 9100, business: 4900 },
]
export default function AreaChartCardStacked() {
  const last = data[data.length - 1]
  return (
    <AreaChartCard
      className="w-full max-w-lg"
      title="Recurring revenue"
      description="Monthly subscriptions in USD"
      stacked
      showLegend
      data={data}
      xKey="month"
      config={{
        starter: { label: "Starter", color: "var(--chart-1)" },
        team: { label: "Team", color: "var(--chart-3)" },
        business: { label: "Business", color: "var(--chart-5)" },
      }}
      footer={
        <span>
          {last.month} total · $
          {(last.starter + last.team + last.business).toLocaleString("en-US")}
        </span>
      }
    />
  )
}
