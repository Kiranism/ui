"use client"

import * as React from "react"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"

import { cn } from "@/lib/utils"
import {
  Card,
  CardAction,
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

type AreaChartCardProps<TData extends Record<string, unknown>> = Omit<
  React.ComponentProps<typeof Card>,
  "title"
> & {
  title: React.ReactNode
  description?: React.ReactNode
  /** Rendered in the top-right corner, e.g. a range selector. */
  action?: React.ReactNode
  footer?: React.ReactNode
  data: TData[]
  /** One entry per series. Keys must match fields in `data`. */
  config: ChartConfig
  /** Field in `data` used for the x axis. */
  xKey: keyof TData & string
  stacked?: boolean
  showLegend?: boolean
  xTickFormatter?: (value: string) => string
  chartClassName?: string
}

function AreaChartCard<TData extends Record<string, unknown>>({
  title,
  description,
  action,
  footer,
  data,
  config,
  xKey,
  stacked = true,
  showLegend = false,
  xTickFormatter,
  chartClassName,
  className,
  ...props
}: AreaChartCardProps<TData>) {
  const id = React.useId().replace(/:/g, "")
  const series = Object.keys(config)

  return (
    <Card
      data-slot="area-chart-card"
      className={cn("@container/area-chart-card", className)}
      {...props}
    >
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
        {action && <CardAction>{action}</CardAction>}
      </CardHeader>
      <CardContent className="px-2 sm:px-(--card-spacing)">
        <ChartContainer
          config={config}
          className={cn("aspect-auto h-62.5 w-full", chartClassName)}
        >
          <AreaChart data={data} margin={{ left: 12, right: 12 }}>
            <defs>
              {series.map((key) => (
                <linearGradient
                  key={key}
                  id={`${id}-${key}`}
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="5%"
                    stopColor={`var(--color-${key})`}
                    stopOpacity={0.8}
                  />
                  <stop
                    offset="95%"
                    stopColor={`var(--color-${key})`}
                    stopOpacity={0.1}
                  />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey={xKey as string}
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
              tickFormatter={xTickFormatter}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            {series.map((key) => (
              <Area
                key={key}
                dataKey={key}
                type="natural"
                fill={`url(#${id}-${key})`}
                stroke={`var(--color-${key})`}
                stackId={stacked ? "stack" : undefined}
              />
            ))}
            {showLegend && <ChartLegend content={<ChartLegendContent />} />}
          </AreaChart>
        </ChartContainer>
      </CardContent>
      {footer && (
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          {footer}
        </CardFooter>
      )}
    </Card>
  )
}

export { AreaChartCard, type AreaChartCardProps }
