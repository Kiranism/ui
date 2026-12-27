/**
 * @title Context menu with checkboxes
 * @description Toggle independent display settings from a context menu.
 * @tags menu, navigation, controls
 */
"use client"

import {
  ContextMenu,
  ContextMenuCheckboxItem,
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
        <ContextMenuCheckboxItem defaultChecked>
          Show hidden files
        </ContextMenuCheckboxItem>
        <ContextMenuCheckboxItem>Compact view</ContextMenuCheckboxItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}
