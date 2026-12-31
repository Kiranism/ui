/**
 * @title Revenue by channel
 * @description Break down a compact currency total with a proportional bar and a labeled key.
 * @tags dashboard, currency, breakdown
 */
import { StatCard } from "@/registry/components/stat-card"

const channels = [
  { name: "Store", amount: 78500, color: "bg-chart-1" },
  { name: "Partners", amount: 32000, color: "bg-chart-3" },
  { name: "Direct", amount: 14500, color: "bg-chart-5" },
]
const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  notation: "compact",
  maximumFractionDigits: 1,
})

export default function StatCardChannelSplit() {
  const total = channels.reduce((sum, item) => sum + item.amount, 0)
  return (
    <StatCard
      className="w-full max-w-sm"
      label="Quarterly revenue"
      value={money.format(total)}
      description={
        <div className="grid gap-3">
          <div
            aria-hidden
            className="flex h-2 gap-0.5 overflow-hidden rounded-full"
          >
            {channels.map(({ name, amount, color }) => (
              <span key={name} className={color} style={{ flex: amount }} />
            ))}
          </div>
          <dl className="grid gap-1.5">
            {channels.map(({ name, amount, color }) => (
              <div
                key={name}
                className="flex items-center justify-between gap-3"
              >
                <dt className="flex items-center gap-2">
                  <span
                    aria-hidden
                    className={"size-2 rounded-full " + color}
                  />
                  {name}
                </dt>
                <dd className="font-medium text-foreground tabular-nums">
                  {money.format(amount)}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      }
    />
  )
}
