/**
 * @title Time range switcher
 * @description The dashboard period picker: 7 days to a year, in a chart card header.
 * @tags dashboard, chart, filter
 */
"use client"

import * as React from "react"

import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/components/segmented-control"

const ranges = [
  { value: "7d", label: "7d", long: "Last 7 days" },
  { value: "30d", label: "30d", long: "Last 30 days" },
  { value: "90d", label: "90d", long: "Last 90 days" },
  { value: "1y", label: "1y", long: "Last 12 months" },
] as const

type Range = (typeof ranges)[number]["value"]

export default function SegmentedControlTimeRange() {
  const [range, setRange] = React.useState<Range>("30d")
  const current = ranges.find((item) => item.value === range)

  return (
    <div className="flex w-full max-w-md items-center justify-between gap-4 rounded-xl border p-4">
      <div className="flex flex-col">
        <span className="text-sm font-medium">Revenue</span>
        <span className="text-xs text-muted-foreground">{current?.long}</span>
      </div>
      <SegmentedControl<Range>
        aria-label="Time range"
        size="sm"
        value={range}
        onValueChange={(value) => value && setRange(value)}
      >
        {ranges.map((item) => (
          <SegmentedControlItem
            key={item.value}
            value={item.value}
            aria-label={item.long}
            className="px-2 font-mono tabular-nums"
          >
            {item.label}
          </SegmentedControlItem>
        ))}
      </SegmentedControl>
    </div>
  )
}
