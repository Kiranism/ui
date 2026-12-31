/**
 * @title Top referral sources
 * @description Rank sources by visits with a mini bar list scaled to the leading source.
 * @tags dashboard, traffic, ranking
 */
import { StatCard } from "@/registry/components/stat-card"

const sources = [
  { label: "Search", visits: 4050 },
  { label: "Newsletter", visits: 2690 },
  { label: "Community", visits: 1320 },
].sort((a, b) => b.visits - a.visits)
const format = new Intl.NumberFormat("en-US")
export default function StatCardRankedSources() {
  return (
    <StatCard
      className="w-full max-w-sm"
      label="Referral visits"
      value={format.format(sources.reduce((sum, item) => sum + item.visits, 0))}
      description={
        <ol className="grid gap-2">
          {sources.map(({ label, visits }) => (
            <li
              key={label}
              className="relative isolate flex justify-between gap-2 px-2 py-1 text-sm text-foreground"
            >
              <span
                aria-hidden
                className="absolute inset-y-0 start-0 -z-10 rounded bg-primary/10"
                style={{ width: (visits / sources[0].visits) * 100 + "%" }}
              />
              {label}
              <span className="font-medium tabular-nums">
                {format.format(visits)}
              </span>
            </li>
          ))}
        </ol>
      }
    />
  )
}
