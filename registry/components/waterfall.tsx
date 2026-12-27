"use client"

import * as React from "react"
import * as WaterfallPrimitive from "@ui-sdk/react/waterfall"
import { ChevronRightIcon } from "lucide-react"

import { cx } from "@/registry/lib/kiranism-utils"

/**
 * Spans on a shared time axis: a trace, a page's requests, a build's steps.
 * A treegrid people walk with the arrow keys. Rows line up on the columns
 * in `--waterfall-columns` (name and timeline by default); add a width per
 * `WaterfallCell` with `className="[--waterfall-columns:12rem_4rem_1fr]"`.
 */
function Waterfall({
  className,
  ...props
}: React.ComponentProps<typeof WaterfallPrimitive.Waterfall>) {
  return (
    <WaterfallPrimitive.Waterfall
      className={cx(
        "relative grid w-full grid-cols-(--waterfall-columns) overflow-hidden text-sm [--waterfall-columns:minmax(8rem,14rem)_minmax(0,1fr)]",
        className
      )}
      {...props}
    />
  )
}

function WaterfallHeaderRow({
  className,
  ...props
}: React.ComponentProps<typeof WaterfallPrimitive.WaterfallHeaderRow>) {
  return (
    <WaterfallPrimitive.WaterfallHeaderRow
      className={cx(
        "col-span-full grid grid-cols-subgrid border-b text-xs text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function WaterfallColumnHeader({
  className,
  ...props
}: React.ComponentProps<typeof WaterfallPrimitive.WaterfallColumnHeader>) {
  return (
    <WaterfallPrimitive.WaterfallColumnHeader
      className={cx(
        "relative flex h-8 min-w-0 items-center px-2 text-start font-medium has-data-[slot=waterfall-axis]:px-0",
        className
      )}
      {...props}
    />
  )
}

/** Round times along the top. Put it in the timeline's column header. */
function WaterfallAxis({
  className,
  children,
  ...props
}: React.ComponentProps<typeof WaterfallPrimitive.WaterfallAxis>) {
  return (
    <WaterfallPrimitive.WaterfallAxis
      className={cx("relative size-full", className)}
      {...props}
    >
      {children ??
        ((state) =>
          state.ticks.map((tick) => (
            <WaterfallTick key={tick.time} time={tick.time}>
              {tick.label}
            </WaterfallTick>
          )))}
    </WaterfallPrimitive.WaterfallAxis>
  )
}

function WaterfallTick({
  className,
  ...props
}: React.ComponentProps<typeof WaterfallPrimitive.WaterfallTick>) {
  return (
    <WaterfallPrimitive.WaterfallTick
      className={cx(
        "absolute inset-y-0 start-(--waterfall-tick) flex items-start border-s border-border ps-1 pt-1 font-mono text-[10px] font-normal whitespace-nowrap tabular-nums",
        className
      )}
      {...props}
    />
  )
}

/** A moment drawn down every row, like DOMContentLoaded, labelled at the top. */
function WaterfallMark({
  className,
  ...props
}: React.ComponentProps<typeof WaterfallPrimitive.WaterfallMark>) {
  return (
    <WaterfallPrimitive.WaterfallMark
      className={cx(
        "pointer-events-none absolute start-(--waterfall-mark) top-0 z-10 h-[200rem] border-s border-dashed border-primary/70 ps-1 pt-4 font-sans text-[10px] font-normal whitespace-nowrap text-primary data-outside:hidden",
        className
      )}
      {...props}
    />
  )
}

function WaterfallRow({
  className,
  ...props
}: React.ComponentProps<typeof WaterfallPrimitive.WaterfallRow>) {
  return (
    <WaterfallPrimitive.WaterfallRow
      className={cx(
        "col-span-full grid cursor-default grid-cols-subgrid items-center rounded-sm outline-none hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-inset data-[selected]:bg-muted [&[hidden]]:hidden",
        className
      )}
      {...props}
    />
  )
}

/** The span's name, indented by its depth. Put a `WaterfallIndicator` first on spans with children. */
function WaterfallRowHeader({
  className,
  ...props
}: React.ComponentProps<typeof WaterfallPrimitive.WaterfallRowHeader>) {
  return (
    <WaterfallPrimitive.WaterfallRowHeader
      className={cx(
        "flex h-7 min-w-0 items-center gap-1 truncate ps-[calc((var(--waterfall-level,1)-1)*1.25rem+0.5rem)] pe-2 text-start font-mono text-xs font-normal",
        className
      )}
      {...props}
    />
  )
}

/** Expands and collapses a span. A chevron by default. */
function WaterfallIndicator({
  className,
  children,
  ...props
}: React.ComponentProps<typeof WaterfallPrimitive.WaterfallIndicator>) {
  return (
    <WaterfallPrimitive.WaterfallIndicator
      className={cx(
        "-ms-0.5 flex size-4 shrink-0 items-center justify-center rounded-sm text-muted-foreground hover:bg-muted hover:text-foreground [&_svg]:size-3.5 [&_svg]:transition-transform [&_svg]:duration-150 data-expanded:[&_svg]:rotate-90 motion-reduce:[&_svg]:transition-none rtl:[&_svg]:-scale-x-100 rtl:data-expanded:[&_svg]:rotate-[-90deg]",
        className
      )}
      {...props}
    >
      {children ?? <ChevronRightIcon aria-hidden="true" />}
    </WaterfallPrimitive.WaterfallIndicator>
  )
}

/** Any column besides the name and the bar, like a status or a size. */
function WaterfallCell({
  className,
  ...props
}: React.ComponentProps<typeof WaterfallPrimitive.WaterfallCell>) {
  return (
    <WaterfallPrimitive.WaterfallCell
      className={cx(
        "flex h-7 min-w-0 items-center truncate px-2 text-xs text-muted-foreground tabular-nums outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-inset",
        className
      )}
      {...props}
    />
  )
}

/**
 * The span's bar on the time axis. Its color is `--waterfall-bar`, the
 * primary color by default; set it per row for status or kind.
 */
function WaterfallBar({
  className,
  ...props
}: React.ComponentProps<typeof WaterfallPrimitive.WaterfallBar>) {
  return (
    <WaterfallPrimitive.WaterfallBar
      className={cx(
        "relative h-7 outline-none before:absolute before:inset-y-2 before:start-(--waterfall-start) before:w-(--waterfall-size) before:rounded-sm before:bg-(--waterfall-bar,var(--color-primary)) before:opacity-70 focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-inset data-[selected]:before:opacity-100",
        className
      )}
      {...props}
    />
  )
}

export {
  Waterfall,
  WaterfallAxis,
  WaterfallBar,
  WaterfallCell,
  WaterfallColumnHeader,
  WaterfallHeaderRow,
  WaterfallIndicator,
  WaterfallMark,
  WaterfallRow,
  WaterfallRowHeader,
  WaterfallTick,
}
