/**
 * @title 0 to 10 score
 * @description Numbered boxes for an NPS-style question, with the ends labelled.
 * @tags form, feedback, survey
 */
"use client"

import * as React from "react"

import { Rating, RatingItem } from "@/registry/components/rating"

export default function RatingNumbers() {
  const [value, setValue] = React.useState<number | null>(null)

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <p id="nps-question" className="text-sm font-medium">
        How likely are you to recommend us to a colleague?
      </p>
      <Rating
        aria-labelledby="nps-question"
        max={11}
        value={value === null ? null : value + 1}
        onValueChange={(next) => setValue(next === null ? null : next - 1)}
        getValueLabel={(score) => `${score - 1} out of 10`}
        className="grid w-full grid-cols-11 gap-1"
      >
        <RatingItem className="h-8 w-full">
          {({ index, checked }) => (
            <span
              aria-hidden="true"
              className="flex size-full items-center justify-center rounded-md border text-sm tabular-nums transition-colors in-data-highlighted:bg-muted data-[checked=true]:border-primary data-[checked=true]:bg-primary data-[checked=true]:text-primary-foreground"
              data-checked={checked}
            >
              {index - 1}
            </span>
          )}
        </RatingItem>
      </Rating>
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>Not likely</span>
        <span>Very likely</span>
      </div>
    </div>
  )
}
