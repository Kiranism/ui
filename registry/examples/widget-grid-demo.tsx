"use client"

import * as React from "react"

import {
  Widget,
  WidgetCard,
  WidgetGrid,
  WidgetHeader,
  WidgetMoveHandle,
  WidgetResizeHandle,
  type WidgetLayout,
} from "@/registry/components/widget-grid"

const initial: WidgetLayout = {
  revenue: { x: 0, y: 0, width: 8, height: 4 },
  signups: { x: 8, y: 0, width: 4, height: 2 },
  churn: { x: 8, y: 2, width: 4, height: 2 },
  deals: { x: 0, y: 4, width: 12, height: 3 },
}

const titles: Record<string, string> = {
  revenue: "Revenue",
  signups: "Signups",
  churn: "Churn",
  deals: "Open deals",
}

const months = [42, 48, 45, 53, 58, 61, 57, 66, 72, 70, 78, 84]

function Body({ id }: { id: string }) {
  if (id === "revenue") {
    return (
      <div className="flex flex-1 flex-col gap-2 p-3">
        <span className="text-2xl font-semibold tabular-nums">$84.2k</span>
        <div className="flex flex-1 items-end gap-1" aria-hidden>
          {months.map((value, index) => (
            <div
              key={index}
              className="flex-1 rounded-sm bg-primary/80 last:bg-primary"
              style={{ height: `${value}%` }}
            />
          ))}
        </div>
      </div>
    )
  }
  if (id === "signups" || id === "churn") {
    return (
      <div className="flex flex-1 flex-col justify-center p-3">
        <span className="text-2xl font-semibold tabular-nums">
          {id === "signups" ? "1,284" : "1.8%"}
        </span>
        <span className="text-xs text-muted-foreground">
          {id === "signups" ? "+12% vs last month" : "-0.4 pt vs last month"}
        </span>
      </div>
    )
  }
  return (
    <ul className="flex flex-1 flex-col divide-y overflow-auto px-3 text-sm">
      {[
        ["Northwind renewal", "$24,000"],
        ["Acme expansion", "$18,500"],
        ["Cobalt pilot", "$6,200"],
      ].map(([name, amount]) => (
        <li key={name} className="flex justify-between py-2">
          <span>{name}</span>
          <span className="text-muted-foreground tabular-nums">{amount}</span>
        </li>
      ))}
    </ul>
  )
}

export default function WidgetGridDemo() {
  const [layout, setLayout] = React.useState(initial)
  return (
    <WidgetGrid
      aria-label="Dashboard"
      value={layout}
      onValueChange={setLayout}
      itemLabel={(key) => titles[key]}
      className="max-w-3xl"
    >
      {Object.keys(layout).map((id) => (
        <Widget key={id} value={id} label={titles[id]!}>
          <WidgetCard>
            <WidgetHeader>
              <WidgetMoveHandle />
              {titles[id]}
            </WidgetHeader>
            <Body id={id} />
            <WidgetResizeHandle />
          </WidgetCard>
        </Widget>
      ))}
    </WidgetGrid>
  )
}
