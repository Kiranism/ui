/**
 * @title Review summary
 * @description A read-only average with a breakdown per star, for a product or vendor page.
 * @tags dashboard, reviews, read-only
 */
"use client"

import { Rating } from "@/registry/components/rating"

const counts = [
  { stars: 5, count: 86 },
  { stars: 4, count: 27 },
  { stars: 3, count: 9 },
  { stars: 2, count: 4 },
  { stars: 1, count: 2 },
]
const total = counts.reduce((sum, row) => sum + row.count, 0)
const average =
  counts.reduce((sum, row) => sum + row.stars * row.count, 0) / total
const number = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 })

export default function RatingSummary() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4 rounded-xl border p-5">
      <div className="flex items-end gap-3">
        <span className="text-4xl font-medium tabular-nums">
          {number.format(average)}
        </span>
        <div className="flex flex-col gap-1 pb-1">
          <Rating
            readOnly
            value={average}
            size="sm"
            className="text-amber-500"
            getValueLabel={(value, max) =>
              `${number.format(value)} out of ${max} stars`
            }
          />
          <span className="text-xs text-muted-foreground">{total} reviews</span>
        </div>
      </div>
      <ul className="flex flex-col gap-1.5">
        {counts.map((row) => {
          const share = row.count / total
          return (
            <li
              key={row.stars}
              className="grid grid-cols-[2.5rem_1fr_2.5rem] items-center gap-3 text-sm"
            >
              <span className="text-muted-foreground">{row.stars} star</span>
              <span
                className="h-1.5 overflow-hidden rounded-full bg-muted"
                role="meter"
                aria-label={`${row.stars} star reviews`}
                aria-valuemin={0}
                aria-valuemax={total}
                aria-valuenow={row.count}
              >
                <span
                  className="block h-full rounded-full bg-amber-500"
                  style={{ width: `${share * 100}%` }}
                />
              </span>
              <span className="text-end font-mono text-xs text-muted-foreground tabular-nums">
                {row.count}
              </span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
