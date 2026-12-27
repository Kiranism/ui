"use client"

import * as React from "react"
import * as MeterPrimitive from "@ui-sdk/react/meter"

import { cx } from "@/registry/lib/kiranism-utils"

/**
 * A reading within a known range, like storage used or a quota, not the
 * progress of a task (use Progress for that). Put a label and value inside;
 * the bar is added for you. Color the fill with `indicatorClassName`.
 */
function Meter({
  className,
  children,
  indicatorClassName,
  ...props
}: React.ComponentProps<typeof MeterPrimitive.Meter> & {
  indicatorClassName?: string
}) {
  return (
    <MeterPrimitive.Meter
      className={cx("flex flex-wrap items-center gap-x-3 gap-y-2", className)}
      {...props}
    >
      {(state) => (
        <>
          {typeof children === "function" ? children(state) : children}
          <MeterTrack>
            <MeterIndicator className={indicatorClassName} />
          </MeterTrack>
        </>
      )}
    </MeterPrimitive.Meter>
  )
}

function MeterTrack({
  className,
  ...props
}: React.ComponentProps<typeof MeterPrimitive.MeterTrack>) {
  return (
    <MeterPrimitive.MeterTrack
      className={cx(
        "relative h-2 w-full basis-full overflow-hidden rounded-full bg-muted",
        className
      )}
      {...props}
    />
  )
}

function MeterIndicator({
  className,
  ...props
}: React.ComponentProps<typeof MeterPrimitive.MeterIndicator>) {
  return (
    <MeterPrimitive.MeterIndicator
      className={cx(
        "h-full rounded-full bg-primary transition-[width] duration-300 motion-reduce:transition-none",
        className
      )}
      {...props}
    />
  )
}

function MeterLabel({
  className,
  ...props
}: React.ComponentProps<typeof MeterPrimitive.MeterLabel>) {
  return (
    <MeterPrimitive.MeterLabel
      className={cx("text-sm font-medium", className)}
      {...props}
    />
  )
}

function MeterValue({
  className,
  ...props
}: React.ComponentProps<typeof MeterPrimitive.MeterValue>) {
  return (
    <MeterPrimitive.MeterValue
      className={cx(
        "ms-auto text-sm text-muted-foreground tabular-nums",
        className
      )}
      {...props}
    />
  )
}

export { Meter, MeterIndicator, MeterLabel, MeterTrack, MeterValue }
