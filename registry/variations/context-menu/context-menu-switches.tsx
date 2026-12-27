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

export default function Particle() {
  return (
    <ContextMenu>
      <ContextMenuTrigger
        tabIndex={0}
        aria-label="Open context actions"
        className="flex h-32 w-full max-w-sm items-center justify-center rounded-lg border border-dashed text-sm text-muted-foreground"
      >
        Right-click or press Shift+F10
      </ContextMenuTrigger>
      <ContextMenuContent>
        <MenuSwitchItem defaultChecked value="auto-save">
          Auto save
        </MenuSwitchItem>
        <MenuSwitchItem value="show-preview">Show preview</MenuSwitchItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}
