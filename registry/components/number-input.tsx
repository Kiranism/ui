"use client"

import * as React from "react"
import * as NumberInputPrimitive from "@ui-sdk/react/number-input"
import { MinusIcon, PlusIcon } from "lucide-react"

import { cx } from "@/registry/lib/kiranism-utils"

/**
 * A number field with optional step buttons and a scrub handle, styled like
 * shadcn/ui's Input. Formats with `Intl.NumberFormat` (`format`, `locale`)
 * while the value stays a number, or `null` when empty.
 */
function NumberInput({
  className,
  ...props
}: React.ComponentProps<typeof NumberInputPrimitive.NumberInput>) {
  return (
    <NumberInputPrimitive.NumberInput
      className={cx("flex w-full min-w-0 flex-col gap-2", className)}
      {...props}
    />
  )
}

/** The input's box: the control and any step buttons or scrub handle inside it. */
function NumberInputGroup({
  className,
  ...props
}: React.ComponentProps<typeof NumberInputPrimitive.NumberInputGroup>) {
  return (
    <NumberInputPrimitive.NumberInputGroup
      className={cx(
        "flex h-8 w-full min-w-0 items-center overflow-hidden rounded-lg border border-input bg-transparent transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 has-[[aria-invalid=true]]:border-destructive has-[[aria-invalid=true]]:ring-3 has-[[aria-invalid=true]]:ring-destructive/20 dark:bg-input/30 data-disabled:cursor-not-allowed data-disabled:bg-input/50 data-disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

function NumberInputControl({
  className,
  ...props
}: React.ComponentProps<typeof NumberInputPrimitive.NumberInputControl>) {
  return (
    <NumberInputPrimitive.NumberInputControl
      className={cx(
        "h-full min-w-0 flex-1 bg-transparent px-2.5 text-base tabular-nums outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed md:text-sm",
        className
      )}
      {...props}
    />
  )
}

const stepButton =
  "flex h-full w-8 shrink-0 items-center justify-center text-muted-foreground transition-colors outline-none hover:bg-muted hover:text-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:size-4"

/** Steps down. Name it after its field when a form has several, like "Decrease seats". */
function NumberInputDecrement({
  className,
  children,
  "aria-label": ariaLabel = "Decrease",
  ...props
}: React.ComponentProps<typeof NumberInputPrimitive.NumberInputDecrement>) {
  return (
    <NumberInputPrimitive.NumberInputDecrement
      aria-label={ariaLabel}
      className={cx(`${stepButton} border-e border-input`, className)}
      {...props}
    >
      {children ?? <MinusIcon aria-hidden="true" />}
    </NumberInputPrimitive.NumberInputDecrement>
  )
}

/** Steps up. Name it after its field when a form has several, like "Increase seats". */
function NumberInputIncrement({
  className,
  children,
  "aria-label": ariaLabel = "Increase",
  ...props
}: React.ComponentProps<typeof NumberInputPrimitive.NumberInputIncrement>) {
  return (
    <NumberInputPrimitive.NumberInputIncrement
      aria-label={ariaLabel}
      className={cx(`${stepButton} border-s border-input`, className)}
      {...props}
    >
      {children ?? <PlusIcon aria-hidden="true" />}
    </NumberInputPrimitive.NumberInputIncrement>
  )
}

/** Drag it sideways to change the value, like a label or a letter in a design tool. */
function NumberInputScrubArea({
  className,
  ...props
}: React.ComponentProps<typeof NumberInputPrimitive.NumberInputScrubArea>) {
  return (
    <NumberInputPrimitive.NumberInputScrubArea
      className={cx(
        "flex cursor-ew-resize items-center select-none data-[orientation=vertical]:cursor-ns-resize",
        className
      )}
      {...props}
    />
  )
}

function NumberInputScrubAreaCursor({
  className,
  ...props
}: React.ComponentProps<
  typeof NumberInputPrimitive.NumberInputScrubAreaCursor
>) {
  return (
    <NumberInputPrimitive.NumberInputScrubAreaCursor
      className={cx("text-foreground drop-shadow-sm [&_svg]:size-4", className)}
      {...props}
    />
  )
}

export {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
  NumberInputScrubArea,
  NumberInputScrubAreaCursor,
}
