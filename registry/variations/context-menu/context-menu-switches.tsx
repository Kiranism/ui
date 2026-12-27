/**
 * @title Context menu with switch items
 * @description Toggle independent preferences with switch styling.
 * @tags menu, navigation, controls
 */
"use client"

import { MenuSwitchItem } from "@/registry/components/menu-switch-item"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"

export default function ContextMenuSwitchesExample() {
  return (
    <ContextMenu>
      <ContextMenuTrigger
        tabIndex={0}
        aria-label="Open context actions"
        className="flex h-32 w-full max-w-sm items-center justify-center rounded-lg border border-dashed text-sm text-muted-foreground"
      >
        Right-click for canvas settings
      </ContextMenuTrigger>
      <ContextMenuContent className="min-w-44">
        {["Show guides", "Show preview", "Snap to grid"].map((label, index) => (
          <MenuSwitchItem
            key={label}
            value={label}
            defaultChecked={index === 0}
          >
            {label}
          </MenuSwitchItem>
        ))}
      </ContextMenuContent>
    </ContextMenu>
  )
}
