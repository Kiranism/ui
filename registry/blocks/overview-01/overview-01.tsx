"use client"

import * as React from "react"
import { createAgent } from "@ui-sdk/react/agent"
import { DownloadIcon, SparklesIcon } from "lucide-react"
import {
  Bar,
  BarChart,
  CartesianGrid,
  Label,
  Pie,
  PieChart,
  XAxis,
} from "recharts"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { AreaChartCard } from "@/registry/components/area-chart-card"
import { RecentSales } from "@/registry/components/recent-sales"
import { StatCard } from "@/registry/components/stat-card"

// Replace the data below with your own. Everything else is layout.

const stats = [
  {
    label: "Total revenue",
    value: "$45,231.89",
    delta: 12.5,
    summary: "Trending up this month",
    description: "Visitors for the last 6 months",
  },
  {
    label: "New customers",
    value: "1,234",
    delta: -20,
    summary: "Down 20% this period",
    description: "Acquisition needs attention",
  },
  {
    label: "Active accounts",
    value: "45,678",
    delta: 12.5,
    summary: "Strong user retention",
    description: "Engagement exceeds targets",
  },
  {
    label: "Growth rate",
    value: "4.5%",
    delta: 4.5,
    summary: "Steady performance",
    description: "Meets growth projections",
  },
]

const visitors = [
  { month: "January", desktop: 186, mobile: 80 },
  { month: "February", desktop: 305, mobile: 200 },
  { month: "March", desktop: 237, mobile: 120 },
  { month: "April", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "June", desktop: 214, mobile: 140 },
]

const trafficPeriods = [
  { value: "first-half", label: "Jan–Jun 2026", start: 0, end: 6 },
  { value: "q1", label: "Jan–Mar 2026", start: 0, end: 3 },
  { value: "q2", label: "Apr–Jun 2026", start: 3, end: 6 },
]

const visitorsConfig = {
  desktop: { label: "Desktop", color: "var(--chart-1)" },
  mobile: { label: "Mobile", color: "var(--chart-2)" },
} satisfies ChartConfig

const browsers = [
  { browser: "chrome", visitors: 275, fill: "var(--color-chrome)" },
  { browser: "safari", visitors: 200, fill: "var(--color-safari)" },
  { browser: "firefox", visitors: 187, fill: "var(--color-firefox)" },
  { browser: "edge", visitors: 173, fill: "var(--color-edge)" },
  { browser: "other", visitors: 90, fill: "var(--color-other)" },
]

const browsersConfig = {
  visitors: { label: "Visitors" },
  chrome: { label: "Chrome", color: "var(--chart-1)" },
  safari: { label: "Safari", color: "var(--chart-2)" },
  firefox: { label: "Firefox", color: "var(--chart-3)" },
  edge: { label: "Edge", color: "var(--chart-4)" },
  other: { label: "Other", color: "var(--chart-5)" },
} satisfies ChartConfig

const sales = [
  {
    name: "Olivia Martin",
    email: "olivia.martin@email.com",
    amount: "+$1,999.00",
  },
  { name: "Jackson Lee", email: "jackson.lee@email.com", amount: "+$39.00" },
  {
    name: "Isabella Nguyen",
    email: "isabella.nguyen@email.com",
    amount: "+$299.00",
  },
  { name: "William Kim", email: "will@email.com", amount: "+$99.00" },
  { name: "Sofia Davis", email: "sofia.davis@email.com", amount: "+$39.00" },
]

function VisitorsBarCard({
  data,
  period,
}: {
  data: typeof visitors
  period: string
}) {
  return (
    <Card className="lg:col-span-4">
      <CardHeader>
        <CardTitle>Visitors by device</CardTitle>
        <CardDescription>{period}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <ChartContainer
          config={visitorsConfig}
          className="aspect-auto h-72 w-full"
        >
          <BarChart accessibilityLayer data={data}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value: string) => value.slice(0, 3)}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dashed" />}
            />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
            <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

function BrowsersDonutCard() {
  const total = React.useMemo(
    () => browsers.reduce((sum, item) => sum + item.visitors, 0),
    []
  )

  return (
    <Card className="lg:col-span-3">
      <CardHeader>
        <CardTitle>Browsers</CardTitle>
        <CardDescription>Share of visitors this half</CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <ChartContainer
          config={browsersConfig}
          className="mx-auto aspect-square max-h-64"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={browsers}
              dataKey="visitors"
              nameKey="browser"
              innerRadius={64}
              strokeWidth={4}
            >
              <Label
                content={({ viewBox }) => {
                  if (!viewBox || !("cx" in viewBox) || !("cy" in viewBox))
                    return null
                  return (
                    <text
                      x={viewBox.cx}
                      y={viewBox.cy}
                      textAnchor="middle"
                      dominantBaseline="middle"
                    >
                      <tspan
                        x={viewBox.cx}
                        y={viewBox.cy}
                        className="fill-foreground text-3xl font-semibold"
                      >
                        {total.toLocaleString("en-US")}
                      </tspan>
                      <tspan
                        x={viewBox.cx}
                        y={(viewBox.cy ?? 0) + 24}
                        className="fill-muted-foreground text-xs"
                      >
                        Visitors
                      </tspan>
                    </text>
                  )
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="text-sm text-muted-foreground">
        Chrome leads with {Math.round((browsers[0].visitors / total) * 100)}% of
        visits
      </CardFooter>
    </Card>
  )
}

function Overview01({ guided = false }: { guided?: boolean }) {
  const reportId = React.useId()
  const [period, setPeriod] = React.useState(trafficPeriods[0])
  const [status, setStatus] = React.useState("")
  const [preparing, setPreparing] = React.useState(false)
  const rows = visitors.slice(period.start, period.end)
  const totalVisitors = rows.reduce(
    (total, row) => total + row.desktop + row.mobile,
    0
  )

  function downloadReport() {
    const csv = [
      "Month,Desktop,Mobile,Total",
      ...rows.map(({ month, desktop, mobile }) =>
        [month, desktop, mobile, desktop + mobile].join(",")
      ),
    ].join("\r\n")
    const url = URL.createObjectURL(
      new Blob([csv], { type: "text/csv;charset=utf-8" })
    )
    const link = document.createElement("a")
    link.href = url
    link.download = `traffic-report-2026-${period.value}.csv`
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
    setStatus(`Downloaded the traffic report for ${period.label}.`)
  }

  async function prepareReport() {
    setPreparing(true)
    try {
      const agent = createAgent({
        allow: ({ label, component, action, confirm }) =>
          !confirm &&
          label === "Traffic period" &&
          component === "select" &&
          action === "setValue",
      })
      const result = await agent.act({
        steps: [{ ref: "Traffic period", action: "setValue", args: ["q2"] }],
      })
      setStatus(
        result.ok
          ? "The agent selected Apr–Jun 2026. Review the charts, then download the CSV."
          : (result.error?.message ??
              "Couldn’t prepare the report. Choose Apr–Jun 2026 to continue.")
      )
    } catch {
      setStatus("Couldn’t prepare the report. Choose Apr–Jun 2026 to continue.")
    } finally {
      setPreparing(false)
    }
  }

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:p-6">
      {!guided && (
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight">
            Hi, welcome back 👋
          </h1>
          <p className="text-sm text-muted-foreground">
            Here&apos;s what happened across your workspace this month.
          </p>
        </div>
      )}
      <Tabs defaultValue="overview" className="gap-4">
        <TabsList aria-label="Dashboard views">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="analytics" disabled>
            Analytics
          </TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="flex flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <StatCard key={stat.label} {...stat} />
            ))}
          </div>
          <section aria-labelledby={reportId} className="grid gap-4">
            <div className="grid gap-3 rounded-xl border bg-card p-4">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div className="grid gap-1">
                  <h2 id={reportId} className="font-semibold">
                    Traffic report
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {period.label} · {totalVisitors.toLocaleString("en-US")}{" "}
                    visitors
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {guided && (
                    <Button
                      variant="outline"
                      onClick={prepareReport}
                      disabled={preparing || period.value === "q2"}
                    >
                      <SparklesIcon aria-hidden="true" />
                      {preparing ? "Preparing…" : "Prepare Q2 with agent"}
                    </Button>
                  )}
                  <Select
                    items={trafficPeriods}
                    value={period.value}
                    onValueChange={(value) => {
                      const next = trafficPeriods.find(
                        (item) => item.value === value
                      )
                      if (!next) return
                      setPeriod(next)
                      setStatus("")
                    }}
                  >
                    <SelectTrigger aria-label="Traffic period">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {trafficPeriods.map(({ value, label }) => (
                        <SelectItem key={value} value={value}>
                          {label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button onClick={downloadReport} disabled={preparing}>
                    <DownloadIcon aria-hidden="true" />
                    Download CSV
                  </Button>
                </div>
              </div>
              <p
                role="status"
                className="text-sm text-muted-foreground empty:sr-only"
              >
                {status}
              </p>
            </div>
            <div className="grid gap-4 lg:grid-cols-7">
              <VisitorsBarCard data={rows} period={period.label} />
              <AreaChartCard
                className="lg:col-span-3"
                title="Traffic trend"
                description="Desktop and mobile visitors, stacked"
                data={rows}
                config={visitorsConfig}
                xKey="month"
                xTickFormatter={(value) => value.slice(0, 3)}
              />
            </div>
          </section>
          <div className="grid gap-4 lg:grid-cols-7">
            <RecentSales
              className="lg:col-span-4"
              description="You made 265 sales this month."
              sales={sales}
            />
            <BrowsersDonutCard />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export { Overview01 }
