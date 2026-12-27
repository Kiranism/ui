/**
 * @title Context menu with icons
 * @description Pair context actions with descriptive icons while keeping text labels.
 * @tags menu, navigation, controls
 */
"use client"

import { useState } from "react"
import { Star, FolderInput, Archive } from "lucide-react"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"

const actions = [
  { name: "Favorite", icon: Star },
  { name: "Move to folder", icon: FolderInput },
  { name: "Archive note", icon: Archive },
]
export default function NoteActions() {
  const [action, setAction] = useState("")
  return (
    <div className="grid gap-2">
      <ContextMenu onAction={setAction}>
        <ContextMenuTrigger
          tabIndex={0}
          aria-label="Note actions"
          className="rounded-xl border bg-muted/30 p-4 text-sm"
        >
          Meeting notes
          <p className="text-xs text-muted-foreground">
            Right-click for note actions
          </p>
        </ContextMenuTrigger>
        <ContextMenuContent>
          {actions.map(({ name, icon: Icon }) => (
            <ContextMenuItem key={name} value={name}>
              <Icon aria-hidden="true" />
              {name}
            </ContextMenuItem>
          ))}
        </ContextMenuContent>
      </ContextMenu>
      {action && <output className="text-xs">{action}</output>}
    </div>
  )
}
