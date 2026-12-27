/**
 * @title Context menu with a submenu
 * @description Open a Share submenu from a context menu.
 * @tags menu, navigation, controls
 */
"use client"

import { useState } from "react"
import {
  ContextMenu,
  ContextMenuItem,
  ContextMenuContent,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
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
          <ContextMenuItem value="Cut">Cut</ContextMenuItem>
          <ContextMenuItem value="Copy">Copy</ContextMenuItem>
          <ContextMenuItem value="Paste">Paste</ContextMenuItem>
          <ContextMenuSub>
            <ContextMenuSubTrigger>Share</ContextMenuSubTrigger>
            <ContextMenuSubContent>
              <ContextMenuItem value="Email link">Email link</ContextMenuItem>
              <ContextMenuItem value="Messages">Messages</ContextMenuItem>
              <ContextMenuItem value="Notes">Notes</ContextMenuItem>
            </ContextMenuSubContent>
          </ContextMenuSub>
        </ContextMenuContent>
      </ContextMenu>
      <output className="text-xs text-muted-foreground">
        {action && `Selected: ${action}`}
      </output>
    </div>
  )
}
