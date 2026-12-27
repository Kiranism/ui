"use client"

import * as React from "react"
import * as SegmentedControlPrimitive from "@ui-sdk/react/segmented-control"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { cx } from "@/registry/lib/kiranism-utils"

const segmentedControlVariants = cva(
  "group/segmented-control relative isolate inline-flex w-fit items-center rounded-lg bg-muted p-[3px] text-muted-foreground data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch data-disabled:opacity-50",
  {
    variants: {
      size: {
        sm: "h-7 text-xs data-[orientation=vertical]:h-auto",
        default: "h-8 text-sm data-[orientation=vertical]:h-auto",
        lg: "h-9 text-sm data-[orientation=vertical]:h-auto",
      },
    },
    defaultVariants: { size: "default" },
  }
)

/**
 * Pick one of a few options, with a background that slides to the choice.
 * Like shadcn/ui's Tabs list, but a form control: one value, one tab stop,
 * arrow keys move the choice. The indicator is added for you.
 */
function SegmentedControl<Value extends string = string>({
  className,
  size,
  children,
  indicatorClassName,
  followHover,
  ...props
}: React.ComponentProps<
  typeof SegmentedControlPrimitive.SegmentedControl<Value>
> &
  VariantProps<typeof segmentedControlVariants> & {
    indicatorClassName?: string
    /** The background follows the item under the pointer. */
    followHover?: boolean
  }) {
  return (
    <SegmentedControlPrimitive.SegmentedControl<Value>
      className={cx(cn(segmentedControlVariants({ size })), className)}
      {...props}
    >
      {(state) => (
        <>
          <SegmentedControlPrimitive.SegmentedControlIndicator
            followHover={followHover}
            className={cn(
              "pointer-events-none absolute top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) -z-10 h-(--segmented-control-indicator-height) w-(--segmented-control-indicator-width) rounded-md bg-background shadow-sm not-data-visible:hidden data-[activation-direction=none]:transition-none motion-safe:transition-[top,left,width,height] motion-safe:duration-200 motion-safe:ease-out dark:bg-input/30 dark:ring-1 dark:ring-input",
              indicatorClassName
            )}
          />
          {typeof children === "function" ? children(state) : children}
        </>
      )}
    </SegmentedControlPrimitive.SegmentedControl>
  )
}

function SegmentedControlItem({
  className,
  ...props
}: React.ComponentProps<
  typeof SegmentedControlPrimitive.SegmentedControlItem
>) {
  return (
    <SegmentedControlPrimitive.SegmentedControlItem
      className={cx(
        "inline-flex h-full flex-1 items-center justify-center gap-1.5 rounded-md px-2.5 font-medium whitespace-nowrap transition-colors outline-none group-data-[orientation=vertical]/segmented-control:h-7 group-data-[orientation=vertical]/segmented-control:flex-none group-data-[orientation=vertical]/segmented-control:justify-start hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 data-checked:text-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
        className
      )}
      {...props}
    />
  )
}

export { SegmentedControl, SegmentedControlItem, segmentedControlVariants }
