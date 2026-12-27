"use client"

import * as React from "react"
import * as RatingPrimitive from "@ui-sdk/react/rating"
import { cva, type VariantProps } from "class-variance-authority"
import { StarIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { cx } from "@/registry/lib/kiranism-utils"

const ratingVariants = cva(
  "inline-flex w-fit items-center text-foreground data-disabled:opacity-50",
  {
    variants: {
      size: {
        sm: "gap-0.5 [&_svg]:size-4",
        default: "gap-0.5 [&_svg]:size-5",
        lg: "gap-1 [&_svg]:size-6",
      },
    },
    defaultVariants: { size: "default" },
  }
)

/**
 * A star rating that works like a radio group: arrow keys pick the score and
 * half stars or averages fill partway. Stars take the text color, so set it
 * with `className="text-amber-500"`. Without children it renders star items.
 */
function Rating({
  className,
  size,
  children,
  ...props
}: React.ComponentProps<typeof RatingPrimitive.Rating> &
  VariantProps<typeof ratingVariants>) {
  return (
    <RatingPrimitive.Rating
      className={cx(cn(ratingVariants({ size })), className)}
      {...props}
    >
      {children ?? <RatingItem />}
    </RatingPrimitive.Rating>
  )
}

/**
 * One star. Its icon (a star by default) is drawn twice: faint underneath and
 * in full color clipped to `--rating-fill`, so 4.3 shows a third of a star.
 * Pass a function as children to draw each star from its state instead.
 */
function RatingItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof RatingPrimitive.RatingItem>) {
  const icon =
    typeof children === "function" ? null : (children ?? <StarIcon />)

  return (
    <RatingPrimitive.RatingItem
      className={cx(
        "relative inline-flex shrink-0 rounded-sm transition-transform duration-150 ease-out outline-none has-focus-visible:ring-3 has-focus-visible:ring-ring/50 motion-safe:not-data-readonly:active:scale-[0.96] data-disabled:pointer-events-none [&_svg]:pointer-events-none",
        className
      )}
      {...props}
    >
      {icon
        ? (state) => (
            <>
              <span aria-hidden="true" className="flex opacity-20">
                {icon}
              </span>
              <span
                aria-hidden="true"
                data-slot="rating-item-fill"
                className="absolute inset-0 flex [clip-path:inset(0_calc(100%_-_var(--rating-fill,0)*100%)_0_0)] rtl:[clip-path:inset(0_0_0_calc(100%_-_var(--rating-fill,0)*100%))] [&_svg]:fill-current"
                hidden={state.fill === 0}
              >
                {icon}
              </span>
            </>
          )
        : children}
    </RatingPrimitive.RatingItem>
  )
}

export { Rating, RatingItem, ratingVariants }
