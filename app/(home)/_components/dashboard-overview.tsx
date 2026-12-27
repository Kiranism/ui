"use client"

import { type ReactNode, useId, useState } from "react"
import {
  BoxesIcon,
  Building2Icon,
  ChevronRightIcon,
  Columns3Icon,
  LayoutDashboardIcon,
  MessageSquareIcon,
  PackageIcon,
  PanelLeftIcon,
  SparklesIcon,
  UsersIcon,
  UsersRoundIcon,
} from "lucide-react"
import { Bar, BarChart, Pie, PieChart, XAxis } from "recharts"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AreaChartCard } from "@/registry/components/area-chart-card"
import { RecentSales } from "@/registry/components/recent-sales"
import { StatCard } from "@/registry/components/stat-card"

import { traffic } from "./dashboard-traffic"

// Embedded version of next-shadcn-uisdk's AppSidebar and dashboard/overview.
// Keep the starter's workspace and account services out of the public demo.
const destinations = [
  { title: "Workspaces", icon: Building2Icon },
  { title: "Teams", icon: UsersRoundIcon },
  { title: "Product", icon: PackageIcon },
  { title: "Users", icon: UsersIcon },
  { title: "Kanban", icon: Columns3Icon },
  { title: "Chat", icon: MessageSquareIcon },
  { title: "AI Chat", icon: SparklesIcon },
]

function AppSidebar() {
  return (
    <nav
      aria-label="Dashboard navigation"
      className="hidden w-12 shrink-0 flex-col border-e bg-sidebar text-sidebar-foreground sm:flex xl:w-38"
    >
      <SidebarHeader className="h-14 flex-row items-center justify-center gap-2 border-b xl:justify-start xl:px-3">
        <span className="grid size-7 place-items-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
          <BoxesIcon aria-hidden className="size-4" />
        </span>
        <span className="sr-only text-sm font-semibold xl:not-sr-only">
          Acme Inc.
        </span>
      </SidebarHeader>
      <div className="p-2">
        <div className="hidden px-2 py-2 text-xs text-muted-foreground xl:block">
          Overview
        </div>
        <SidebarMenu className="gap-1">
          <SidebarMenuItem>
            <div
              aria-current="page"
              className="flex h-8 items-center gap-2 rounded-md bg-sidebar-accent px-2 text-[13px] font-medium"
            >
              <LayoutDashboardIcon aria-hidden className="size-4 shrink-0" />
              <span className="sr-only xl:not-sr-only">Dashboard</span>
            </div>
          </SidebarMenuItem>
          {destinations.map(({ title, icon: Icon }) => (
            <SidebarMenuItem key={title}>
              <Button
                variant="ghost"
                size="sm"
                disabled
                className="h-8 w-full justify-start gap-2 px-2 text-[13px] font-normal"
              >
                <Icon aria-hidden className="size-4 shrink-0" />
                <span className="sr-only xl:not-sr-only">{title}</span>
              </Button>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </div>
    </nav>
  )
}

const metrics = [
  { label: "Total Revenue", value: "$1,250.00", delta: 12.5 },
  { label: "New Customers", value: "1,234", delta: -20 },
  { label: "Active Accounts", value: "45,678", delta: 12.5 },
  { label: "Growth Rate", value: "4.5%", delta: 4.5 },
]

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

const series = {
  desktop: { label: "Desktop", color: "var(--chart-1)" },
  mobile: { label: "Mobile", color: "var(--chart-2)" },
}

const browsers = ["Chrome", "Safari", "Firefox", "Edge", "Other"].map(
  (browser, i) => ({
    browser,
    visitors: [275, 200, 187, 173, 90][i],
    fill: `var(--chart-${i + 1})`,
  })
)

function TrafficCharts({ device, days }: { device: string; days: number }) {
  const pattern = useId()
  const rows = traffic.slice(-days)
  const config = Object.fromEntries(
    Object.entries(series).filter(([key]) => device === "all" || key === device)
  )
  const total = rows.reduce(
    (sum, row) =>
      sum +
      (config.desktop ? row.desktop : 0) +
      (config.mobile ? row.mobile : 0),
    0
  )
  return (
    <div className="grid min-w-0 gap-3 @min-[35rem]/overview:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
      <AreaChartCard
        size="sm"
        title={`${total.toLocaleString("en-US")} visitors`}
        description={`${device === "all" ? "All devices" : config[device].label} · ${rows[0].day} – Jun 14`}
        data={rows}
        config={config}
        xKey="day"
        showLegend
        chartClassName="h-46"
      />
      <RecentSales
        size="sm"
        sales={sales}
        className="[&_li]:gap-2 [&_li]:text-xs [&_li_p:last-child]:hidden [&_ul]:gap-3"
      />
      <Card size="sm">
        <CardHeader>
          <CardTitle>Daily visitors by device</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={config} className="aspect-auto h-40 w-full">
            <BarChart data={rows}>
              <defs>
                <pattern
                  id={pattern}
                  width="5"
                  height="5"
                  patternUnits="userSpaceOnUse"
                  patternTransform="rotate(-45)"
                >
                  <rect
                    width="5"
                    height="5"
                    opacity={0.55}
                    fill="var(--color-mobile)"
                  />
                  <rect width="1" height="5" fill="var(--color-mobile)" />
                </pattern>
              </defs>
              <XAxis
                dataKey="day"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
              />
              <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
              {config.desktop && (
                <Bar dataKey="desktop" fill="var(--color-desktop)" radius={3} />
              )}
              {config.mobile && (
                <Bar dataKey="mobile" fill={`url(#${pattern})`} radius={3} />
              )}
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
      <Card size="sm">
        <CardHeader>
          <CardTitle>Browsers this month</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{ visitors: { label: "Visitors" } }}
            className="aspect-auto h-40 w-full"
          >
            <PieChart>
              <ChartTooltip
                content={<ChartTooltipContent hideLabel nameKey="browser" />}
              />
              <Pie
                data={browsers}
                dataKey="visitors"
                nameKey="browser"
                innerRadius="57%"
              />
            </PieChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  )
}

export function DashboardOverview({
  device,
  days,
  children,
}: {
  device: string
  days: number
  children: ReactNode
}) {
  const [sidebar, setSidebar] = useState(true)
  return (
    <div className="flex min-w-0">
      {sidebar && <AppSidebar />}
      <div className="@container/overview min-w-0 flex-1">
        <div className="flex h-14 items-center gap-2 border-b px-3 text-xs">
          <Button
            size="icon-sm"
            variant="ghost"
            className="hidden sm:inline-flex"
            aria-label="Toggle dashboard sidebar"
            aria-expanded={sidebar}
            onClick={() => setSidebar(!sidebar)}
          >
            <PanelLeftIcon aria-hidden />
          </Button>
          <span className="text-muted-foreground">Dashboard</span>
          <ChevronRightIcon
            aria-hidden
            className="size-3.5 text-muted-foreground"
          />
          <span className="font-medium">Overview</span>
        </div>
        <Tabs defaultValue="overview" className="gap-0">
          <div className="flex flex-wrap items-center justify-between gap-2 px-3 pt-4 @md/overview:px-4">
            <TabsList aria-label="Dashboard views">
              <TabsTrigger value="overview" className="text-xs">
                Overview
              </TabsTrigger>
              <TabsTrigger value="analytics" className="text-xs" disabled>
                Analytics
              </TabsTrigger>
            </TabsList>
            <div className="flex flex-wrap gap-2">{children}</div>
          </div>
          <TabsContent
            value="overview"
            className="max-h-114 min-w-0 [scrollbar-width:thin] space-y-3 overflow-y-auto p-3 outline-offset-[-3px] @md/overview:p-4 @min-[35rem]/overview:max-h-none"
          >
            <div className="grid grid-cols-2 gap-3 @min-[35rem]/overview:grid-cols-4">
              {metrics.map((metric) => (
                <StatCard
                  key={metric.label}
                  {...metric}
                  size="sm"
                  className="bg-linear-to-t from-primary/5 to-card [&_[data-slot=card-action]]:self-start [&_[data-slot=card-description]]:text-xs [&_[data-slot=card-header]]:flex [&_[data-slot=card-header]]:flex-col [&_[data-slot=card-title]]:text-lg"
                />
              ))}
            </div>
            <TrafficCharts device={device} days={days} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
