/**
 * @title Build pipeline
 * @description CI steps with a status and duration column, the failed step in red.
 * @tags devops, status, dashboard
 */
"use client"

import type { WaterfallData } from "@ui-sdk/react/waterfall"
import { CircleCheckIcon, CircleXIcon, CircleMinusIcon } from "lucide-react"

import {
  Waterfall,
  WaterfallAxis,
  WaterfallBar,
  WaterfallCell,
  WaterfallColumnHeader,
  WaterfallHeaderRow,
  WaterfallRow,
  WaterfallRowHeader,
} from "@/registry/components/waterfall"

type Status = "passed" | "failed" | "skipped"

const steps: (WaterfallData[number] & { status: Status })[] = [
  {
    value: "install",
    label: "Install",
    start: 0,
    duration: 41_000,
    status: "passed",
  },
  {
    value: "lint",
    label: "Lint",
    start: 41_000,
    duration: 18_000,
    status: "passed",
  },
  {
    value: "types",
    label: "Type check",
    start: 41_000,
    duration: 26_000,
    status: "passed",
  },
  {
    value: "unit",
    label: "Unit tests",
    start: 41_000,
    duration: 72_000,
    status: "passed",
  },
  {
    value: "build",
    label: "Build",
    start: 67_000,
    duration: 64_000,
    status: "passed",
  },
  {
    value: "e2e",
    label: "E2E tests",
    start: 131_000,
    duration: 95_000,
    status: "failed",
  },
  {
    value: "deploy",
    label: "Deploy",
    start: 226_000,
    duration: 0,
    status: "skipped",
  },
]

const icons = {
  passed: { icon: CircleCheckIcon, className: "text-muted-foreground" },
  failed: { icon: CircleXIcon, className: "text-destructive" },
  skipped: { icon: CircleMinusIcon, className: "text-muted-foreground/60" },
}

const seconds = new Intl.NumberFormat("en-US", {
  style: "unit",
  unit: "second",
  unitDisplay: "narrow",
  maximumFractionDigits: 0,
})

export default function WaterfallPipeline() {
  return (
    <div className="w-full max-w-2xl overflow-x-auto rounded-lg border">
      <Waterfall
        aria-label="Pipeline #4821"
        items={steps}
        locale="en-US"
        format={(time) => seconds.format(time / 1000)}
        className="min-w-lg [--waterfall-columns:minmax(7rem,9rem)_3.5rem_minmax(0,1fr)]"
      >
        <WaterfallHeaderRow>
          <WaterfallColumnHeader>Step</WaterfallColumnHeader>
          <WaterfallColumnHeader className="justify-end">
            Time
          </WaterfallColumnHeader>
          <WaterfallColumnHeader aria-label="Timeline">
            <WaterfallAxis maxTicks={4} />
          </WaterfallColumnHeader>
        </WaterfallHeaderRow>
        {steps.map((step) => {
          const status = icons[step.status]
          return (
            <WaterfallRow
              key={step.value}
              value={step.value}
              style={
                {
                  "--waterfall-bar":
                    step.status === "failed"
                      ? "var(--destructive)"
                      : "var(--muted-foreground)",
                } as React.CSSProperties
              }
            >
              <WaterfallRowHeader className="gap-2 font-sans">
                <status.icon
                  role="img"
                  aria-label={step.status}
                  className={`size-3.5 shrink-0 ${status.className}`}
                />
                {step.label}
              </WaterfallRowHeader>
              <WaterfallCell className="justify-end font-mono">
                {step.status === "skipped"
                  ? "-"
                  : seconds.format(step.duration / 1000)}
              </WaterfallCell>
              <WaterfallBar />
            </WaterfallRow>
          )
        })}
      </Waterfall>
    </div>
  )
}
