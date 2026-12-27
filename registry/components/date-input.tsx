"use client"

import * as React from "react"
import * as DateInputPrimitive from "@ui-sdk/react/date-input"

import { cx } from "@/registry/lib/kiranism-utils"

/**
 * Type a date one part at a time, in the order and clock of the locale,
 * styled like shadcn/ui's Input. The value is an ISO string like `"2026-11-02"`,
 * or `null` until every part is filled. Set `locale` when the server render
 * matters, so it doesn't change on hydration.
 */
function DateInput({
  className,
  children,
  ...props
}: React.ComponentProps<typeof DateInputPrimitive.DateInput>) {
  return (
    <DateInputPrimitive.DateInput
      className={cx(
        "flex h-8 w-full min-w-0 items-center rounded-lg border border-input bg-transparent px-2 text-base whitespace-nowrap transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 data-invalid:border-destructive data-invalid:ring-3 data-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:data-invalid:ring-destructive/40 data-disabled:cursor-not-allowed data-disabled:bg-input/50 data-disabled:opacity-50",
        className
      )}
      {...props}
    >
      {children ??
        (({ segments }) =>
          segments.map((segment) => (
            <DateInputSegment key={segment.key} segment={segment} />
          )))}
    </DateInputPrimitive.DateInput>
  )
}

/**
 * One part of the date, or the text between parts (`data-type="literal"`).
 * Render these yourself from the root's `segments` to change how they look.
 */
function DateInputSegment({
  className,
  ...props
}: React.ComponentProps<typeof DateInputPrimitive.DateInputSegment>) {
  return (
    <DateInputPrimitive.DateInputSegment
      className={cx(
        "box-content w-[2ch] rounded-sm bg-transparent px-0.5 text-center tabular-nums caret-transparent outline-none placeholder:text-muted-foreground focus:bg-accent focus:text-accent-foreground focus:placeholder:text-accent-foreground disabled:cursor-not-allowed data-[type=dayPeriod]:w-[2.5ch] data-[type=literal]:w-auto data-[type=literal]:min-w-0 data-[type=literal]:px-0 data-[type=literal]:whitespace-pre data-[type=literal]:text-muted-foreground data-[type=year]:w-[4ch] supports-[field-sizing:content]:field-sizing-content supports-[field-sizing:content]:w-auto supports-[field-sizing:content]:min-w-[2ch]",
        className
      )}
      {...props}
    />
  )
}

export { DateInput, DateInputSegment }
