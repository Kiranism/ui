/**
 * @title Context menu with labeled groups
 * @description Separate actions into labeled groups in a context menu.
 * @tags menu, navigation, controls
 */
"use client"

import { useState } from "react"
import {
  ContextMenu,
  ContextMenuGroup,
  ContextMenuLabel,
  ContextMenuItem,
  ContextMenuContent,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"

export default function Particle() {
  const [action, setAction] = useState("")
  return (
    <div className="grid w-full justify-items-center gap-2">
      <ContextMenu onAction={setAction}>
        <ContextMenuTrigger
          tabIndex={0}
          aria-label="Open context actions"
          className="flex h-32 w-full max-w-sm items-center justify-center rounded-lg border border-dashed text-sm text-muted-foreground"
        >
          Right-click or press Shift+F10
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuGroup>
            <ContextMenuLabel>File</ContextMenuLabel>
            <ContextMenuItem value="Rename">Rename</ContextMenuItem>
            <ContextMenuItem value="Duplicate">Duplicate</ContextMenuItem>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuGroup>
            <ContextMenuLabel>Share</ContextMenuLabel>
            <ContextMenuItem value="Send copy">Send copy</ContextMenuItem>
            <ContextMenuItem value="Export">Export</ContextMenuItem>
          </ContextMenuGroup>
        </ContextMenuContent>
      </ContextMenu>
      <output className="text-xs text-muted-foreground">
        {action && `Selected: ${action}`}
      </output>
    </div>
  )
}
