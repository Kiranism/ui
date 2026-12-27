/**
 * @title Context menu with icons
 * @description Pair context actions with descriptive icons while keeping text labels.
 * @tags menu, navigation, controls
 */
"use client"

import { useState } from "react"
import { CopyIcon, PencilIcon, ShareIcon, TrashIcon } from "lucide-react"
import {
  ContextMenu,
  ContextMenuItem,
  ContextMenuContent,
  ContextMenuSeparator,
  ContextMenuShortcut,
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
          <ContextMenuItem value="Edit">
            <PencilIcon aria-hidden="true" />
            Edit
            <ContextMenuShortcut>⌘E</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuItem value="Copy">
            <CopyIcon aria-hidden="true" />
            Copy
            <ContextMenuShortcut>⌘C</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuItem value="Share">
            <ShareIcon aria-hidden="true" />
            Share
          </ContextMenuItem>
          <ContextMenuSeparator />
          <ContextMenuItem variant="destructive" value="Delete">
            <TrashIcon aria-hidden="true" />
            Delete
            <ContextMenuShortcut>⌘⌫</ContextMenuShortcut>
          </ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
      <output className="text-xs text-muted-foreground">
        {action && `Selected: ${action}`}
      </output>
    </div>
  )
}
