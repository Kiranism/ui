/**
 * @title Network requests
 * @description A page's requests with their size, and DOMContentLoaded drawn down every row.
 * @tags performance, developer, dashboard
 */
"use client"

import type { WaterfallData } from "@ui-sdk/react/waterfall"

import {
  Waterfall,
  WaterfallAxis,
  WaterfallBar,
  WaterfallCell,
  WaterfallColumnHeader,
  WaterfallHeaderRow,
  WaterfallMark,
  WaterfallRow,
  WaterfallRowHeader,
} from "@/registry/components/waterfall"

const requests: WaterfallData = [
  { value: "document", label: "/dashboard", start: 0, duration: 182 },
  { value: "styles", label: "app.css", start: 190, duration: 96 },
  { value: "script", label: "app.js", start: 192, duration: 410 },
  { value: "font", label: "inter.woff2", start: 300, duration: 220 },
  { value: "user", label: "api/user", start: 610, duration: 240 },
  { value: "stats", label: "api/stats", start: 615, duration: 380 },
  { value: "avatar", label: "avatar.png", start: 860, duration: 150 },
]

const sizes: Record<string, string> = {
  document: "14 kB",
  styles: "8 kB",
  script: "212 kB",
  font: "48 kB",
  user: "1 kB",
  stats: "6 kB",
  avatar: "36 kB",
}

const kinds: Record<string, string> = {
  document: "var(--chart-1)",
  styles: "var(--chart-2)",
  script: "var(--chart-3)",
  font: "var(--chart-4)",
  user: "var(--chart-5)",
  stats: "var(--chart-5)",
  avatar: "var(--chart-4)",
}

export default function WaterfallNetwork() {
  return (
    <div className="w-full max-w-2xl overflow-x-auto rounded-lg border">
      <Waterfall
        aria-label="Network requests"
        items={requests}
        locale="en-US"
        format={{ style: "unit", unit: "millisecond", unitDisplay: "narrow" }}
        getBarLabel={(request, { start, duration }) =>
          `${sizes[request.value]}, starts at ${start}, takes ${duration}`
        }
        className="min-w-lg [--waterfall-columns:minmax(7rem,10rem)_4rem_minmax(0,1fr)]"
      >
        <WaterfallHeaderRow>
          <WaterfallColumnHeader>Name</WaterfallColumnHeader>
          <WaterfallColumnHeader className="justify-end">
            Size
          </WaterfallColumnHeader>
          <WaterfallColumnHeader aria-label="Timeline">
            <WaterfallAxis maxTicks={5} />
            <WaterfallMark time={620}>DOMContentLoaded</WaterfallMark>
          </WaterfallColumnHeader>
        </WaterfallHeaderRow>
        {requests.map((request) => (
          <WaterfallRow
            key={request.value}
            value={request.value}
            style={
              { "--waterfall-bar": kinds[request.value] } as React.CSSProperties
            }
          >
            <WaterfallRowHeader>{request.label}</WaterfallRowHeader>
            <WaterfallCell className="justify-end">
              {sizes[request.value]}
            </WaterfallCell>
            <WaterfallBar />
          </WaterfallRow>
        ))}
      </Waterfall>
    </div>
  )
}
