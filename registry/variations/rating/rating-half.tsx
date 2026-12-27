/**
 * @title Half stars
 * @description Each half is its own score, with the value beside the stars.
 * @tags form, feedback
 */
"use client"

import * as React from "react"

import { Rating } from "@/registry/components/rating"

export default function RatingHalf() {
  const [value, setValue] = React.useState<number | null>(3.5)

  return (
    <div className="flex items-center gap-3">
      <Rating
        aria-label="Rate this vendor"
        step={0.5}
        value={value}
        onValueChange={setValue}
        className="text-amber-500"
      />
      <span className="font-mono text-sm text-muted-foreground tabular-nums">
        {value?.toFixed(1) ?? "-"} / 5
      </span>
    </div>
  )
}
