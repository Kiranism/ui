"use client"

import * as React from "react"
import * as CalendarPrimitive from "@ui-sdk/react/calendar"
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { cx } from "@/registry/lib/kiranism-utils"

type CaptionLayout = "label" | "dropdown"

/**
 * A month calendar. Values are ISO date strings ("2026-10-16"): a date in
 * `mode="single"`, a list in `"multiple"`, `[start, end]` in `"range"`.
 */
function Calendar({
  className,
  months = 1,
  showOutsideDays = true,
  captionLayout = "label",
  ...props
}: Omit<React.ComponentProps<typeof CalendarPrimitive.Calendar>, "children"> & {
  /** "dropdown" shows month and year selects instead of the heading. */
  captionLayout?: CaptionLayout
}) {
  return (
    <CalendarPrimitive.Calendar
      months={months}
      showOutsideDays={showOutsideDays}
      className={cx(
        "group/calendar w-fit bg-background p-2 [--cell-radius:var(--radius-md)] [--cell-size:--spacing(8)] in-data-[slot=card-content]:bg-transparent",
        className
      )}
      {...props}
    >
      <CalendarBody months={months} captionLayout={captionLayout} />
    </CalendarPrimitive.Calendar>
  )
}

/**
 * The header and month grids, without a root. Renders inside a `Calendar`
 * or a `DatePickerContent`.
 */
function CalendarBody({
  months = 1,
  captionLayout = "label",
}: {
  months?: number
  captionLayout?: CaptionLayout
}) {
  return (
    <div data-slot="calendar-body" className="flex flex-col gap-2">
      <div
        data-slot="calendar-nav"
        className="flex h-(--cell-size) items-center justify-between gap-1"
      >
        <CalendarPrevious />
        {captionLayout === "dropdown" ? (
          <div className="flex items-center gap-1.5">
            <CalendarMonthSelect />
            <CalendarYearSelect />
          </div>
        ) : (
          <CalendarHeading />
        )}
        <CalendarNext />
      </div>
      <div className="flex flex-col gap-4 md:flex-row">
        {Array.from({ length: months }, (_, offset) => (
          <CalendarMonth key={offset} offset={offset} />
        ))}
      </div>
    </div>
  )
}

const navButton = cn(
  buttonVariants({ variant: "ghost", size: "icon" }),
  "size-(--cell-size) p-0 data-disabled:pointer-events-none data-disabled:opacity-50 rtl:[&_svg]:rotate-180"
)

function CalendarPrevious({
  className,
  children,
  ...props
}: React.ComponentProps<typeof CalendarPrimitive.CalendarPrevious>) {
  return (
    <CalendarPrimitive.CalendarPrevious
      aria-label="Previous month"
      className={cx(navButton, className)}
      {...props}
    >
      {children ?? <ChevronLeftIcon aria-hidden />}
    </CalendarPrimitive.CalendarPrevious>
  )
}

function CalendarNext({
  className,
  children,
  ...props
}: React.ComponentProps<typeof CalendarPrimitive.CalendarNext>) {
  return (
    <CalendarPrimitive.CalendarNext
      aria-label="Next month"
      className={cx(navButton, className)}
      {...props}
    >
      {children ?? <ChevronRightIcon aria-hidden />}
    </CalendarPrimitive.CalendarNext>
  )
}

function CalendarHeading({
  className,
  ...props
}: React.ComponentProps<typeof CalendarPrimitive.CalendarHeading>) {
  return (
    <CalendarPrimitive.CalendarHeading
      className={cx("m-0 text-sm font-medium select-none", className)}
      {...props}
    />
  )
}

const selectClasses =
  "h-7 cursor-pointer rounded-(--cell-radius) border border-input bg-transparent px-1.5 text-sm font-medium outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 data-disabled:opacity-50 dark:bg-input/30"

function CalendarMonthSelect({
  className,
  ...props
}: React.ComponentProps<typeof CalendarPrimitive.CalendarMonthSelect>) {
  return (
    <CalendarPrimitive.CalendarMonthSelect
      aria-label="Month"
      className={cx(selectClasses, className)}
      {...props}
    />
  )
}

function CalendarYearSelect({
  className,
  ...props
}: React.ComponentProps<typeof CalendarPrimitive.CalendarYearSelect>) {
  return (
    <CalendarPrimitive.CalendarYearSelect
      aria-label="Year"
      className={cx(selectClasses, className)}
      {...props}
    />
  )
}

/** One month: weekday headers and the weeks, each date a `CalendarDay`. */
function CalendarMonth({
  className,
  offset = 0,
  ...props
}: Omit<
  React.ComponentProps<typeof CalendarPrimitive.CalendarGrid>,
  "children"
>) {
  return (
    <CalendarPrimitive.CalendarGrid
      offset={offset}
      className={cx(
        "border-separate border-spacing-x-0 border-spacing-y-1",
        className
      )}
      {...props}
    >
      <CalendarPrimitive.CalendarWeekdays>
        {(index) => (
          <CalendarPrimitive.CalendarWeekday
            index={index}
            className="size-(--cell-size) p-0 text-[0.8rem] font-normal text-muted-foreground select-none"
          />
        )}
      </CalendarPrimitive.CalendarWeekdays>
      <CalendarPrimitive.CalendarWeeks>
        {(cell) => <CalendarDay value={cell.date} />}
      </CalendarPrimitive.CalendarWeeks>
    </CalendarPrimitive.CalendarGrid>
  )
}

function CalendarDay({
  className,
  ...props
}: React.ComponentProps<typeof CalendarPrimitive.CalendarDay>) {
  return (
    <CalendarPrimitive.CalendarDay
      className={cx(
        cn(
          "relative size-(--cell-size) cursor-pointer rounded-(--cell-radius) p-0 text-center text-sm tabular-nums outline-none select-none hover:bg-muted focus-visible:z-10 focus-visible:ring-3 focus-visible:ring-ring/50",
          "data-outside:text-muted-foreground data-today:bg-muted data-today:font-medium data-unavailable:text-muted-foreground data-unavailable:line-through data-disabled:pointer-events-none data-disabled:opacity-50",
          "data-[selected]:not-data-range-middle:bg-primary data-[selected]:not-data-range-middle:text-primary-foreground data-[selected]:not-data-range-middle:hover:bg-primary/90",
          "data-range-middle:rounded-none data-range-middle:bg-muted data-range-middle:text-foreground data-range-middle:hover:bg-muted",
          "data-range-end:not-data-range-start:rounded-s-none data-range-start:not-data-range-end:rounded-e-none",
          "data-preview:not-data-range-start:not-data-range-end:rounded-none data-preview:not-data-range-start:not-data-range-end:bg-muted"
        ),
        className
      )}
      {...props}
    />
  )
}

export {
  Calendar,
  CalendarBody,
  CalendarDay,
  CalendarHeading,
  CalendarMonth,
  CalendarMonthSelect,
  CalendarNext,
  CalendarPrevious,
  CalendarYearSelect,
}
