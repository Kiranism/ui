"use client"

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

type Span = {
  value: string
  label: string
  start: number
  duration: number
  children?: Span[]
}

const trace: Span[] = [
  {
    value: "checkout",
    label: "POST /checkout",
    start: 0,
    duration: 920,
    children: [
      { value: "auth", label: "auth.verify", start: 12, duration: 64 },
      {
        value: "cart",
        label: "cart.load",
        start: 80,
        duration: 310,
        children: [
          {
            value: "cart-db",
            label: "db.query carts",
            start: 96,
            duration: 140,
          },
          {
            value: "prices",
            label: "pricing.quote",
            start: 240,
            duration: 136,
          },
        ],
      },
      { value: "payment", label: "payments.charge", start: 400, duration: 470 },
      { value: "email", label: "email.enqueue", start: 880, duration: 30 },
    ],
  },
]

const milliseconds = {
  style: "unit",
  unit: "millisecond",
  unitDisplay: "narrow",
} as const

function flatten(spans: Span[]): Span[] {
  return spans.flatMap((span) => [span, ...flatten(span.children ?? [])])
}

export default function WaterfallDemo() {
  return (
    <div className="w-full max-w-2xl overflow-x-auto rounded-lg border">
      <Waterfall
        aria-label="Checkout trace"
        items={trace}
        defaultExpanded={["checkout", "cart"]}
        format={milliseconds}
        locale="en-US"
        className="min-w-lg"
      >
        <WaterfallHeaderRow>
          <WaterfallColumnHeader>Span</WaterfallColumnHeader>
          <WaterfallColumnHeader aria-label="Timeline">
            <WaterfallAxis maxTicks={5} />
          </WaterfallColumnHeader>
        </WaterfallHeaderRow>
        {flatten(trace).map((span) => (
          <WaterfallRow key={span.value} value={span.value}>
            <WaterfallRowHeader>
              {span.children && <WaterfallIndicator />}
              {span.label}
            </WaterfallRowHeader>
            <WaterfallBar />
          </WaterfallRow>
        ))}
      </Waterfall>
    </div>
  )
}
