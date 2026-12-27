"use client"

import * as React from "react"
import * as ListboxPrimitive from "@ui-sdk/react/listbox"
import { CheckIcon } from "lucide-react"

import { cx } from "@/registry/lib/kiranism-utils"

/**
 * A list of options that stays in view. Add `multiple` for Shift ranges,
 * Ctrl or ⌘ to add, and Ctrl or ⌘ + A for all. `orientation="horizontal"`
 * moves with Left and Right instead.
 */
function Listbox<T = string, Multiple extends boolean | undefined = false>(
  props: ListboxPrimitive.ListboxProps<T, Multiple>
) {
  const { className } = props
  // Rebuilt rather than spread: TypeScript loses the value / multiple
  // pairing when a rest object is taken from these props.
  const merged = {
    ...props,
    className: cx(
      "flex flex-col gap-px rounded-lg outline-none data-[orientation=horizontal]:flex-row data-disabled:opacity-50",
      className
    ),
  } as ListboxPrimitive.ListboxProps<T, Multiple>
  return <ListboxPrimitive.Listbox<T, Multiple> {...merged} />
}

function ListboxItem<T = string>({
  className,
  children,
  ...props
}: Parameters<typeof ListboxPrimitive.ListboxItem<T>>[0]) {
  return (
    <ListboxPrimitive.ListboxItem<T>
      className={cx(
        "group/listbox-item relative flex cursor-default items-center gap-2 rounded-md py-1.5 pr-8 pl-2 text-sm outline-none select-none hover:bg-muted data-highlighted:ring-2 data-highlighted:ring-ring/50 data-[selected]:bg-accent data-[selected]:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      {children}
    </ListboxPrimitive.ListboxItem>
  )
}

/** A check at the end of a selected item. Pass children to replace it. */
function ListboxItemIndicator({
  className,
  children,
  ...props
}: React.ComponentProps<typeof ListboxPrimitive.ListboxItemIndicator>) {
  return (
    <ListboxPrimitive.ListboxItemIndicator
      className={cx(
        "pointer-events-none absolute right-2 flex size-4 items-center justify-center",
        className
      )}
      {...props}
    >
      {children ?? <CheckIcon />}
    </ListboxPrimitive.ListboxItemIndicator>
  )
}

function ListboxGroup({
  className,
  ...props
}: React.ComponentProps<typeof ListboxPrimitive.ListboxGroup>) {
  return (
    <ListboxPrimitive.ListboxGroup
      className={cx("flex flex-col gap-px", className)}
      {...props}
    />
  )
}

function ListboxGroupLabel({
  className,
  ...props
}: React.ComponentProps<typeof ListboxPrimitive.ListboxGroupLabel>) {
  return (
    <ListboxPrimitive.ListboxGroupLabel
      className={cx("px-2 py-1 text-xs text-muted-foreground", className)}
      {...props}
    />
  )
}

function ListboxSeparator({
  className,
  ...props
}: React.ComponentProps<typeof ListboxPrimitive.ListboxSeparator>) {
  return (
    <ListboxPrimitive.ListboxSeparator
      className={cx("-mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  )
}

export {
  Listbox,
  ListboxGroup,
  ListboxGroupLabel,
  ListboxItem,
  ListboxItemIndicator,
  ListboxSeparator,
}
