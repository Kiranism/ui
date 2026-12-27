import { StatCard } from "@/registry/components/stat-card"

export default function StatCardDemo() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-2">
      <StatCard
        label="Total revenue"
        value="$45,231.89"
        delta={12.5}
        summary="Trending up this month"
        description="Revenue for the last 6 months"
      />
      <StatCard
        label="Churn rate"
        value="2.4%"
        delta={-0.8}
        invertTrend
        summary="Down from last quarter"
        description="Lower is better"
      />
    </div>
  )
}
