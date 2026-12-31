/**
 * @title Weekly sparkline
 * @description Pair the current order count with a compact line and a text summary of the week.
 * @tags dashboard, orders, sparkline
 */
import { StatCard } from "@/registry/components/stat-card"

const orders = [104, 128, 121, 152, 135, 162, 180]
export default function StatCardSparkline() {
  const low = Math.min(...orders)
  const high = Math.max(...orders)
  const points = orders
    .map((count, i) =>
      [
        (i * 300) / (orders.length - 1),
        54 - ((count - low) * 48) / Math.max(1, high - low),
      ].join(",")
    )
    .join(" ")
  return (
    <StatCard
      className="w-full max-w-sm"
      label="Orders today"
      value={orders.at(-1)}
      description={
        <div className="grid gap-2">
          <svg
            role="img"
            aria-label={
              "Daily orders from Monday to Sunday: " + orders.join(", ")
            }
            viewBox="0 0 300 60"
            preserveAspectRatio="none"
            className="h-14 w-full text-chart-1"
          >
            <polygon
              points={"0,60 " + points + " 300,60"}
              fill="currentColor"
              fillOpacity="0.12"
            />
            <polyline
              points={points}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <div className="flex justify-between gap-2 text-xs tabular-nums">
            <span>Last 7 days</span>
            <span>
              Low {low} · High {high}
            </span>
          </div>
        </div>
      }
    />
  )
}
