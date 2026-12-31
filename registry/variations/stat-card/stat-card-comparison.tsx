/**
 * @title Period comparison
 * @description Compare response times across two weeks and treat lower latency as an improvement.
 * @tags dashboard, comparison, performance
 */
import { StatCard } from "@/registry/components/stat-card"

export default function StatCardComparison() {
  const current = 238
  const previous = 280
  return (
    <StatCard
      className="w-full max-w-sm"
      label="Median response time"
      value={current + " ms"}
      invertTrend
      delta={Number(((current / previous - 1) * 100).toFixed(1))}
      summary={previous + " ms last week"}
      description="API requests across all regions"
    />
  )
}
