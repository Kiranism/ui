"use client"

import * as React from "react"
import * as TreePrimitive from "@ui-sdk/react/tree"
import { ChevronRightIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { cx } from "@/registry/lib/kiranism-utils"

/**
 * A tree of items, like folders and files. Arrow keys move and open
 * branches; typing jumps to a match. Pass `items` or `paths` to build it from
 * data, `onAction` to open an item, `mode="multiple"` to select several.
 */
function Tree({
  className,
  ...props
}: React.ComponentProps<typeof TreePrimitive.Tree>) {
  return (
    <TreePrimitive.Tree
      className={cx("flex flex-col gap-px text-sm outline-none", className)}
      {...props}
    />
  )
}

/**
 * One item. Give it a `TreeGroup` of children to make it a branch. The row
 * itself is the `TreeItemLabel` inside it.
 */
function TreeItem({
  className,
  ...props
}: React.ComponentProps<typeof TreePrimitive.TreeItem>) {
  return (
    <TreePrimitive.TreeItem
      className={cx(
        // Focus stays on the item, which also wraps its children, so only
        // its own row shows the ring.
        "outline-none [&:focus-visible>[data-slot=tree-label]]:ring-2 [&:focus-visible>[data-slot=tree-label]]:ring-ring/50",
        className
      )}
      {...props}
    />
  )
}

/** The row: indented by depth, highlighted while selected or current. */
function TreeItemLabel({
  className,
  ...props
}: React.ComponentProps<typeof TreePrimitive.TreeItemLabel>) {
  return (
    <TreePrimitive.TreeItemLabel
      className={cx(
        cn(
          "flex h-8 w-full min-w-0 cursor-default items-center gap-1.5 rounded-md ps-[calc((var(--tree-level,1)-1)*1rem+0.25rem)] pe-2 text-left select-none hover:bg-muted",
          "data-[current]:bg-accent data-[current]:font-medium data-[selected]:bg-accent data-[selected]:font-medium data-[selected]:text-accent-foreground",
          "data-pending:cursor-wait data-disabled:pointer-events-none data-disabled:opacity-50",
          "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
        ),
        className
      )}
      {...props}
    />
  )
}

/**
 * The chevron that turns while a branch is open. On a leaf it keeps the
 * space, so labels line up.
 */
function TreeItemIndicator({
  className,
  children,
  ...props
}: React.ComponentProps<typeof TreePrimitive.TreeItemIndicator>) {
  return (
    <TreePrimitive.TreeItemIndicator
      className={cx(
        "flex size-5 shrink-0 items-center justify-center rounded-sm text-muted-foreground transition-transform duration-150 not-data-[branch]:invisible hover:bg-foreground/5 data-expanded:rotate-90 data-loading:animate-pulse motion-reduce:transition-none rtl:-scale-x-100",
        className
      )}
      {...props}
    >
      {children ?? <ChevronRightIcon className="size-3.5" />}
    </TreePrimitive.TreeItemIndicator>
  )
}

/** A branch's children. */
function TreeGroup({
  className,
  ...props
}: React.ComponentProps<typeof TreePrimitive.TreeGroup>) {
  return (
    <TreePrimitive.TreeGroup
      className={cx("flex flex-col gap-px", className)}
      {...props}
    />
  )
}

/** Drives a tree from anywhere: `expand`, `collapse`, `reveal`, `focus`. */
const createTreeController = TreePrimitive.createTreeController

export {
  createTreeController,
  Tree,
  TreeGroup,
  TreeItem,
  TreeItemIndicator,
  TreeItemLabel,
}
