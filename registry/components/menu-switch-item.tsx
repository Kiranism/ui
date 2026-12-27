"use client"

import type { ComponentProps } from "react"
import { MenuCheckboxItem } from "@ui-sdk/react/menu"

import { cx } from "@/registry/lib/kiranism-utils"

function MenuSwitchItem({
  className,
  children,
  ...props
}: Omit<ComponentProps<typeof MenuCheckboxItem>, "children"> & {
  children: React.ReactNode
}) {
  return (
    <MenuCheckboxItem
      className={cx(
        "group/menu-switch flex cursor-default items-center justify-between gap-3 rounded-md px-1.5 py-1 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-disabled:opacity-50",
        className
      )}
      {...props}
    >
      {children}
      <span
        aria-hidden="true"
        className="flex h-4 w-7 shrink-0 items-center rounded-full bg-input px-0.5 transition-colors group-data-checked/menu-switch:bg-primary"
      >
        <span className="size-3 rounded-full bg-background shadow-xs transition-transform group-data-checked/menu-switch:translate-x-3 rtl:group-data-checked/menu-switch:-translate-x-3" />
      </span>
    </MenuCheckboxItem>
  )
}

export { MenuSwitchItem }
