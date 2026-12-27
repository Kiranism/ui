/**
 * @title Trace with details
 * @description Spans colored by kind; select one to see its timing beside the trace.
 * @tags observability, developer, dashboard
 */
"use client"

import * as React from "react"
import {
  createWaterfallController,
  visibleWaterfallRows,
} from "@ui-sdk/react/waterfall"

import { Button } from "@/components/ui/button"
import {
  Waterfall,
  WaterfallAxis,
  WaterfallBar,
  WaterfallColumnHeader,
  WaterfallHeaderRow,
  WaterfallIndicator,
  WaterfallRow,
  WaterfallRowHeader,
} from "@/registry/components/waterfall"

type Kind = "http" | "db" | "external" | "queue"
type Span = {
  value: string
  label: string
  kind: Kind
  start: number
  duration: number
  children?: Span[]
}

const trace: Span[] = [
  {
    value: "checkout",
    label: "POST /checkout",
    kind: "http",
    start: 0,
    duration: 920,
    children: [
      {
        value: "auth",
        label: "auth.verify",
        kind: "http",
        start: 12,
        duration: 64,
      },
      {
        value: "cart",
        label: "cart.load",
        kind: "http",
        start: 80,
        duration: 310,
        children: [
          {
            value: "cart-db",
            label: "SELECT carts",
            kind: "db",
            start: 96,
            duration: 140,
          },
          {
            value: "prices",
            label: "SELECT prices",
            kind: "db",
            start: 240,
            duration: 136,
          },
        ],
      },
      {
        value: "payment",
        label: "payments.charge",
        kind: "external",
        start: 400,
        duration: 470,
        children: [
          {
            value: "fraud",
            label: "fraud.score",
            kind: "external",
            start: 410,
            duration: 120,
          },
          {
            value: "gateway",
            label: "gateway.capture",
            kind: "external",
            start: 540,
            duration: 310,
          },
        ],
      },
      {
        value: "email",
        label: "email.enqueue",
        kind: "queue",
        start: 880,
        duration: 30,
      },
    ],
  },
]

const colors: Record<Kind, string> = {
  http: "var(--chart-1)",
  db: "var(--chart-2)",
  external: "var(--chart-4)",
  queue: "var(--chart-5)",
}

const total = trace[0].duration
const ms = new Intl.NumberFormat("en-US", {
  style: "unit",
  unit: "millisecond",
  unitDisplay: "narrow",
})
const percent = new Intl.NumberFormat("en-US", {
  style: "percent",
  maximumFractionDigits: 1,
})

function find(spans: Span[], value: string | null): Span | undefined {
  for (const span of spans) {
    if (span.value === value) return span
    const found = find(span.children ?? [], value)
    if (found) return found
  }
}

export default function WaterfallTraceDetails() {
  const [controller] = React.useState(() => createWaterfallController())
  const [expanded, setExpanded] = React.useState(["checkout"])
  const [value, setValue] = React.useState<string | null>("payment")
  const rows = visibleWaterfallRows(trace, expanded)
  const selected = find(trace, value)

  return (
    <div className="flex w-full max-w-3xl flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          size="sm"
          variant="outline"
          onClick={() => controller.expandAll()}
        >
          Expand all
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => controller.collapseAll()}
        >
          Collapse all
        </Button>
        <ul className="ms-auto flex flex-wrap gap-3 text-xs text-muted-foreground">
          {(Object.keys(colors) as Kind[]).map((kind) => (
            <li key={kind} className="flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="size-2 rounded-full"
                style={{ background: colors[kind] }}
              />
              {kind}
            </li>
          ))}
        </ul>
      </div>
      <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_14rem]">
        <div className="min-w-0 overflow-x-auto rounded-lg border">
          <Waterfall
            aria-label="Payment trace"
            items={trace}
            controller={controller}
            expanded={expanded}
            onExpandedChange={setExpanded}
            value={value}
            onValueChange={setValue}
            locale="en-US"
            format={{
              style: "unit",
              unit: "millisecond",
              unitDisplay: "narrow",
            }}
            className="min-w-md"
          >
            <WaterfallHeaderRow>
              <WaterfallColumnHeader>Span</WaterfallColumnHeader>
              <WaterfallColumnHeader aria-label="Timeline">
                <WaterfallAxis maxTicks={4} />
              </WaterfallColumnHeader>
            </WaterfallHeaderRow>
            {rows.map(({ item }) => {
              const span = item as Span
              return (
                <WaterfallRow
                  key={span.value}
                  value={span.value}
                  style={
                    {
                      "--waterfall-bar": colors[span.kind],
                    } as React.CSSProperties
                  }
                >
                  <WaterfallRowHeader>
                    {span.children && <WaterfallIndicator />}
                    {span.label}
                  </WaterfallRowHeader>
                  <WaterfallBar />
                </WaterfallRow>
              )
            })}
          </Waterfall>
        </div>
        <aside
          aria-label="Span details"
          aria-live="polite"
          className="flex flex-col gap-3 rounded-lg border p-4 text-sm"
        >
          {selected ? (
            <>
              <span className="truncate font-mono text-xs">
                {selected.label}
              </span>
              <dl className="grid grid-cols-2 gap-y-2 text-xs">
                <dt className="text-muted-foreground">Kind</dt>
                <dd>{selected.kind}</dd>
                <dt className="text-muted-foreground">Starts</dt>
                <dd className="tabular-nums">{ms.format(selected.start)}</dd>
                <dt className="text-muted-foreground">Duration</dt>
                <dd className="tabular-nums">{ms.format(selected.duration)}</dd>
                <dt className="text-muted-foreground">Of total</dt>
                <dd className="tabular-nums">
                  {percent.format(selected.duration / total)}
                </dd>
              </dl>
            </>
          ) : (
            <span className="text-muted-foreground">Select a span</span>
          )}
        </aside>
      </div>
    </div>
  )
}
