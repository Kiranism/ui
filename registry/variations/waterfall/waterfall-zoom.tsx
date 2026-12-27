/**
 * @title Zoom and pan
 * @description Zoom into part of a long trace and move along it; bars outside shrink to the edge.
 * @tags observability, developer
 */
"use client"

import * as React from "react"
import type { WaterfallData } from "@ui-sdk/react/waterfall"
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ZoomInIcon,
  ZoomOutIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Waterfall,
  WaterfallAxis,
  WaterfallBar,
  WaterfallColumnHeader,
  WaterfallHeaderRow,
  WaterfallRow,
  WaterfallRowHeader,
} from "@/registry/components/waterfall"

const jobs: WaterfallData = Array.from({ length: 10 }, (_, index) => ({
  value: `job-${index + 1}`,
  label: `sync.batch_${String(index + 1).padStart(2, "0")}`,
  start: index * 380 + (index % 3) * 90,
  duration: 300 + ((index * 137) % 420),
}))
const END = Math.max(...jobs.map((job) => job.start + job.duration))
const ms = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 })

export default function WaterfallZoom() {
  const [range, setRange] = React.useState<[number, number]>([0, END])
  const width = range[1] - range[0]

  function zoom(factor: number) {
    const center = range[0] + width / 2
    const next = Math.min(END, Math.max(400, width * factor))
    const start = Math.max(0, Math.min(END - next, center - next / 2))
    setRange([start, start + next])
  }

  function pan(direction: 1 | -1) {
    const shift = width * 0.25 * direction
    const start = Math.max(0, Math.min(END - width, range[0] + shift))
    setRange([start, start + width])
  }

  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <div className="flex items-center gap-1">
        <Button
          size="icon-sm"
          variant="outline"
          aria-label="Zoom in"
          onClick={() => zoom(0.5)}
          disabled={width <= 400}
        >
          <ZoomInIcon aria-hidden="true" />
        </Button>
        <Button
          size="icon-sm"
          variant="outline"
          aria-label="Zoom out"
          onClick={() => zoom(2)}
          disabled={width >= END}
        >
          <ZoomOutIcon aria-hidden="true" />
        </Button>
        <Button
          size="icon-sm"
          variant="outline"
          aria-label="Earlier"
          onClick={() => pan(-1)}
          disabled={range[0] <= 0}
        >
          <ChevronLeftIcon aria-hidden="true" />
        </Button>
        <Button
          size="icon-sm"
          variant="outline"
          aria-label="Later"
          onClick={() => pan(1)}
          disabled={range[1] >= END}
        >
          <ChevronRightIcon aria-hidden="true" />
        </Button>
        <span className="ms-2 font-mono text-xs text-muted-foreground tabular-nums">
          {ms.format(range[0])} to {ms.format(range[1])} ms
        </span>
        <Button
          size="sm"
          variant="ghost"
          className="ms-auto"
          onClick={() => setRange([0, END])}
        >
          Reset
        </Button>
      </div>
      <div className="overflow-x-auto rounded-lg border">
        <Waterfall
          aria-label="Sync jobs"
          items={jobs}
          range={range}
          locale="en-US"
          format={{ style: "unit", unit: "millisecond", unitDisplay: "narrow" }}
          className="min-w-lg"
        >
          <WaterfallHeaderRow>
            <WaterfallColumnHeader>Job</WaterfallColumnHeader>
            <WaterfallColumnHeader aria-label="Timeline">
              <WaterfallAxis maxTicks={5} />
            </WaterfallColumnHeader>
          </WaterfallHeaderRow>
          {jobs.map((job) => (
            <WaterfallRow key={job.value} value={job.value}>
              <WaterfallRowHeader>{job.label}</WaterfallRowHeader>
              <WaterfallBar />
            </WaterfallRow>
          ))}
        </Waterfall>
      </div>
    </div>
  )
}
