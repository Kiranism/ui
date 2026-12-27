/**
 * @title Pinned reports grid
 * @description Report tiles that wrap into rows; arrows move between tiles and, once one is picked up, move it a row at a time.
 * @tags dashboard, grid
 */
"use client"

import * as React from "react"

import {
  Sortable,
  SortableItem,
  SortableList,
} from "@/registry/components/sortable"

type Report = { id: string; name: string; value: string; change: string }

const initial: Report[] = [
  { id: "mrr", name: "MRR", value: "$84.2k", change: "+6.1%" },
  { id: "churn", name: "Churn", value: "1.8%", change: "-0.4 pt" },
  { id: "nps", name: "NPS", value: "52", change: "+3" },
  { id: "trials", name: "Trials", value: "318", change: "+12%" },
  { id: "tickets", name: "Open tickets", value: "41", change: "-9" },
  { id: "arpu", name: "ARPU", value: "$96", change: "+$4" },
]

export default function SortableGridVariation() {
  const [reports, setReports] = React.useState(initial)
  return (
    <Sortable
      orientation="grid"
      value={reports}
      onValueChange={setReports}
      getItemValue={(report) => report.id}
      getItemLabel={(report) => report.name}
    >
      <SortableList<Report>
        aria-label="Pinned reports"
        className="w-full max-w-xl [--sortable-min:9rem]"
      >
        {(order) =>
          order.map((report) => (
            <SortableItem
              key={report.id}
              value={report.id}
              className="flex-col items-start gap-1 p-3"
            >
              <span className="text-xs text-muted-foreground">
                {report.name}
              </span>
              <span className="text-xl font-semibold tabular-nums">
                {report.value}
              </span>
              <span className="text-xs text-muted-foreground tabular-nums">
                {report.change} vs last month
              </span>
            </SortableItem>
          ))
        }
      </SortableList>
    </Sortable>
  )
}
