/**
 * @title Context menu with links
 * @description Navigate to documentation or the variations gallery using context-menu links.
 * @tags menu, navigation, controls
 */
"use client"

import Link from "next/link"

import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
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
        <ContextMenuItem render={<Link href="/docs" />}>Docs</ContextMenuItem>
        <ContextMenuItem render={<Link href="/variations" />}>
          Variations
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}
