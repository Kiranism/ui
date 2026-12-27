import * as React from "react"
import {
  ToolbarButton as ToolbarButtonPrimitive,
  ToolbarGroup as ToolbarGroupPrimitive,
  ToolbarInput as ToolbarInputPrimitive,
  ToolbarLink as ToolbarLinkPrimitive,
  Toolbar as ToolbarPrimitive,
  ToolbarSeparator as ToolbarSeparatorPrimitive,
} from "@ui-sdk/react/toolbar"

import { buttonVariants } from "@/components/ui/button"
import { cx } from "@/registry/lib/kiranism-utils"

function Toolbar({
  className,
  ...props
}: React.ComponentProps<typeof ToolbarPrimitive>) {
  return (
    <ToolbarPrimitive
      data-slot="toolbar"
      className={cx(
        "flex items-center gap-1 data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch",
        className
      )}
      {...props}
    />
  )
}

type ToolbarButtonProps = React.ComponentProps<typeof ToolbarButtonPrimitive> &
  NonNullable<Parameters<typeof buttonVariants>[0]>

/** A toolbar item that looks like `Button`. Render a menu or popover trigger through it with `render`. */
function ToolbarButton({
  className,
  variant = "ghost",
  size = "sm",
  ...props
}: ToolbarButtonProps) {
  return (
    <ToolbarButtonPrimitive
      data-slot="toolbar-button"
      data-variant={variant}
      data-size={size}
      className={cx(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
}

function ToolbarLink({
  className,
  ...props
}: React.ComponentProps<typeof ToolbarLinkPrimitive>) {
  return (
    <ToolbarLinkPrimitive
      data-slot="toolbar-link"
      className={cx(buttonVariants({ variant: "link", size: "sm" }), className)}
      {...props}
    />
  )
}

function ToolbarInput({
  className,
  ...props
}: React.ComponentProps<typeof ToolbarInputPrimitive>) {
  return (
    <ToolbarInputPrimitive
      data-slot="toolbar-input"
      className={cx(
        "h-7 min-w-0 rounded-md border border-input bg-transparent px-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30",
        className
      )}
      {...props}
    />
  )
}

function ToolbarGroup({
  className,
  ...props
}: React.ComponentProps<typeof ToolbarGroupPrimitive>) {
  return (
    <ToolbarGroupPrimitive
      data-slot="toolbar-group"
      className={cx("flex items-center gap-1", className)}
      {...props}
    />
  )
}

function ToolbarSeparator({
  className,
  ...props
}: React.ComponentProps<typeof ToolbarSeparatorPrimitive>) {
  return (
    <ToolbarSeparatorPrimitive
      data-slot="toolbar-separator"
      className={cx(
        "shrink-0 self-stretch bg-border data-[orientation=horizontal]:h-px data-[orientation=vertical]:my-1 data-[orientation=vertical]:w-px",
        className
      )}
      {...props}
    />
  )
}

export {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarInput,
  ToolbarLink,
  ToolbarSeparator,
  type ToolbarButtonProps,
}
