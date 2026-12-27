/**
 * @title Basic context menu
 * @description Open common actions with a right-click or the keyboard context-menu shortcut.
 * @tags menu, navigation, controls
 */
"use client"

import { useState } from "react"
import {
  ContextMenu,
  ContextMenuItem,
  ContextMenuContent,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"

export default function PageActions() {
  const [action, setAction] = useState("")
  return (
    <div className="grid w-full justify-items-center gap-2">
      <ContextMenu onAction={setAction}>
        <ContextMenuTrigger
          tabIndex={0}
          aria-label="Open context actions"
          className="flex h-32 w-full max-w-sm items-center justify-center rounded-lg border border-dashed text-sm text-muted-foreground"
        >
          Right-click this page preview
        </ContextMenuTrigger>
        <ContextMenuContent>
          {["Reload", "Open in reader", "Save offline"].map((label) => (
            <ContextMenuItem key={label} value={label}>
              {label}
            </ContextMenuItem>
          ))}
        </ContextMenuContent>
      </ContextMenu>
      <output className="text-xs text-muted-foreground">
        {action && `Selected: ${action}`}
      </output>
    </div>
  )
}
