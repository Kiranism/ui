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

export default function ContextMenuCheckboxesExample() {
  return (
    <ContextMenu>
      <ContextMenuTrigger
        tabIndex={0}
        aria-label="Open context actions"
        className="flex h-32 w-full max-w-sm items-center justify-center rounded-lg border border-dashed text-sm text-muted-foreground"
      >
        Right-click for display options
      </ContextMenuTrigger>
      <ContextMenuContent className="min-w-44">
        {["Show thumbnails", "Show file size", "Show owner"].map(
          (label, index) => (
            <ContextMenuCheckboxItem
              closeOnSelect={false}
              key={label}
              defaultChecked={index === 0}
            >
              {label}
            </ContextMenuCheckboxItem>
          )
        )}
      </ContextMenuContent>
    </ContextMenu>
  )
}
