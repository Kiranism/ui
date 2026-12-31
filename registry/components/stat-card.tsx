import * as React from "react"
import { TrendingDownIcon, TrendingUpIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

type StatCardProps = Omit<React.ComponentProps<typeof Card>, "title"> & {
  /** What the metric measures, e.g. "Total revenue". */
  label: React.ReactNode
  /** The headline value, already formatted. */
  value: React.ReactNode
  /** Percentage change versus the previous period, e.g. `12.5` or `-4`. */
  delta?: number
  /** Set when a decrease is the good outcome (churn, latency, cost). */
  invertTrend?: boolean
  /** First footer line, shown next to the trend icon. */
  summary?: React.ReactNode
  /** Muted second footer line. */
  description?: React.ReactNode
}

function StatCard({
  label,
  value,
  delta,
  invertTrend = false,
  summary,
  description,
  className,
  ...props
}: StatCardProps) {
  const hasDelta = typeof delta === "number"
  const isUp = hasDelta && delta >= 0
  const isPositive = hasDelta && isUp !== invertTrend
  const TrendIcon = isUp ? TrendingUpIcon : TrendingDownIcon

  return (
    <Card
      data-slot="stat-card"
      className={cn("@container/stat-card", className)}
      {...props}
    >
      <CardHeader>
        <CardDescription>{label}</CardDescription>
        <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/stat-card:text-3xl">
          {value}
        </CardTitle>
        {hasDelta && (
          <CardAction>
            <Badge
              variant="outline"
              className={cn(
                "tabular-nums",
                isPositive
                  ? "text-emerald-600 dark:text-emerald-400"
                  : "text-destructive"
              )}
            >
              <TrendIcon />
              {isUp ? "+" : ""}
              {delta}%
            </Badge>
          </CardAction>
        )}
      </CardHeader>
      {(summary || description) && (
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          {summary && (
            <div className="flex items-center gap-2 font-medium">
              {summary}
              {hasDelta && <TrendIcon className="size-4" />}
            </div>
          )}
          {description && (
            <div className="w-full text-muted-foreground">{description}</div>
          )}
        </CardFooter>
      )}
    </Card>
  )
}

export { StatCard, type StatCardProps }
