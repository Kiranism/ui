/**
 * @title Full width with counts
 * @description Status tabs over a list, each with how many it holds.
 * @tags dashboard, filter, table
 */
"use client"

import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/components/segmented-control"

const statuses = [
  { value: "all", label: "All", count: 128 },
  { value: "open", label: "Open", count: 42 },
  { value: "paid", label: "Paid", count: 79 },
  { value: "overdue", label: "Overdue", count: 7 },
]

export default function SegmentedControlCounts() {
  return (
    <SegmentedControl
      aria-label="Invoice status"
      defaultValue="all"
      className="w-full max-w-lg"
    >
      {statuses.map((status) => (
        <SegmentedControlItem key={status.value} value={status.value}>
          {status.label}
          <span className="font-mono text-xs text-muted-foreground tabular-nums">
            {status.count}
          </span>
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  )
}
