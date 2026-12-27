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
  ContextMenuTrigger,
} from "@/components/ui/context-menu"

export default function ContextMenuGroupLabelsExample() {
  const [action, setAction] = useState("")
  return (
    <div className="grid w-full justify-items-center gap-2">
      <ContextMenu onAction={setAction}>
        <ContextMenuTrigger
          tabIndex={0}
          aria-label="Open context actions"
          className="flex h-32 w-full max-w-sm items-center justify-center rounded-lg border border-dashed text-sm text-muted-foreground"
        >
          Right-click for workspace actions
        </ContextMenuTrigger>
        <ContextMenuContent className="min-w-44">
          {Object.entries({
            Workspace: ["Pin to board", "Move to backlog"],
            Sharing: ["Invite reviewers", "Publish link"],
          }).map(([heading, actions]) => (
            <ContextMenuGroup key={heading}>
              <ContextMenuLabel>{heading}</ContextMenuLabel>
              {actions.map((action) => (
                <ContextMenuItem key={action} value={action}>
                  {action}
                </ContextMenuItem>
              ))}
            </ContextMenuGroup>
          ))}
        </ContextMenuContent>
      </ContextMenu>
      <output className="text-xs text-muted-foreground">
        {action && `Selected: ${action}`}
      </output>
    </div>
  )
}
