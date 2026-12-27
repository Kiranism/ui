"use client"

import * as React from "react"
import * as TimelinePrimitive from "@ui-sdk/react/timeline"

import { cx } from "@/registry/lib/kiranism-utils"

/**
 * Events in order, as a list people can move through with the arrow keys.
 * Vertical by default; `orientation="horizontal"` lays them out as a row,
 * like a roadmap. Give it an `aria-label`.
 */
function Timeline({
  className,
  ...props
}: React.ComponentProps<typeof TimelinePrimitive.Timeline>) {
  return (
    <TimelinePrimitive.Timeline
      className={cx(
        "flex flex-col data-[orientation=horizontal]:grid data-[orientation=horizontal]:auto-cols-fr data-[orientation=horizontal]:grid-flow-col",
        className
      )}
      {...props}
    />
  )
}

/**
 * One event. Set `status` to `complete`, `current` or `upcoming` for a
 * process like an order; the marker and line follow it.
 */
function TimelineItem({
  className,
  ...props
}: React.ComponentProps<typeof TimelinePrimitive.TimelineItem>) {
  return (
    <TimelinePrimitive.TimelineItem
      className={cx(
        "group/timeline-item relative grid grid-cols-[1.5rem_minmax(0,1fr)] content-start gap-x-3 rounded-md pb-6 outline-none last:pb-0 focus-visible:ring-3 focus-visible:ring-ring/50 data-last:pb-0 data-[orientation=horizontal]:grid-cols-1 data-[orientation=horizontal]:gap-x-0 data-[orientation=horizontal]:pe-4 data-[orientation=horizontal]:pb-0 [&>:not([data-slot=timeline-marker],[data-slot=timeline-connector])]:col-start-2 data-[orientation=horizontal]:[&>:not([data-slot=timeline-marker],[data-slot=timeline-connector])]:col-start-1",
        className
      )}
      {...props}
    />
  )
}

/**
 * The dot on the line. Put an icon or an avatar inside to use that instead.
 */
function TimelineMarker({
  className,
  ...props
}: React.ComponentProps<typeof TimelinePrimitive.TimelineMarker>) {
  return (
    <TimelinePrimitive.TimelineMarker
      className={cx(
        "relative z-10 col-start-1 row-span-4 row-start-1 flex size-6 items-center justify-center rounded-full text-muted-foreground not-empty:border not-empty:bg-background empty:before:size-2.5 empty:before:rounded-full empty:before:bg-muted-foreground/40 empty:before:ring-4 empty:before:ring-background data-complete:not-empty:border-primary data-complete:not-empty:bg-primary data-complete:not-empty:text-primary-foreground data-complete:empty:before:bg-primary data-current:not-empty:border-primary data-current:not-empty:text-primary data-current:not-empty:ring-4 data-current:not-empty:ring-primary/15 data-current:empty:before:bg-primary data-current:empty:before:ring-primary/20 data-upcoming:not-empty:border-dashed data-upcoming:empty:before:border data-upcoming:empty:before:border-muted-foreground/50 data-upcoming:empty:before:bg-background data-[orientation=horizontal]:row-span-1 data-[orientation=horizontal]:mb-3 [&_svg]:size-3.5 [&_svg]:shrink-0",
        className
      )}
      {...props}
    />
  )
}

/** The line to the next event. Hidden after the last one. */
function TimelineConnector({
  className,
  ...props
}: React.ComponentProps<typeof TimelinePrimitive.TimelineConnector>) {
  return (
    <TimelinePrimitive.TimelineConnector
      className={cx(
        "pointer-events-none absolute start-3 top-7 bottom-1 w-0 -translate-x-1/2 border-s border-border group-last/timeline-item:hidden group-data-last/timeline-item:hidden data-complete:border-primary data-upcoming:border-dashed data-[orientation=horizontal]:start-7 data-[orientation=horizontal]:end-1 data-[orientation=horizontal]:top-3 data-[orientation=horizontal]:bottom-auto data-[orientation=horizontal]:h-0 data-[orientation=horizontal]:w-auto data-[orientation=horizontal]:translate-x-0 data-[orientation=horizontal]:border-s-0 data-[orientation=horizontal]:border-t rtl:translate-x-1/2",
        className
      )}
      {...props}
    />
  )
}

function TimelineTitle({
  className,
  ...props
}: React.ComponentProps<typeof TimelinePrimitive.TimelineTitle>) {
  return (
    <TimelinePrimitive.TimelineTitle
      className={cx(
        "min-h-6 pt-0.5 text-sm leading-5 font-medium text-foreground data-upcoming:text-muted-foreground data-[orientation=horizontal]:min-h-0 data-[orientation=horizontal]:pt-0",
        className
      )}
      {...props}
    />
  )
}

/** When it happened. Pass `dateTime` so machines can read it. */
function TimelineTime({
  className,
  ...props
}: React.ComponentProps<typeof TimelinePrimitive.TimelineTime>) {
  return (
    <TimelinePrimitive.TimelineTime
      className={cx("text-xs text-muted-foreground tabular-nums", className)}
      {...props}
    />
  )
}

function TimelineDescription({
  className,
  ...props
}: React.ComponentProps<typeof TimelinePrimitive.TimelineDescription>) {
  return (
    <TimelinePrimitive.TimelineDescription
      className={cx("mt-1 text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Timeline,
  TimelineConnector,
  TimelineDescription,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
}
