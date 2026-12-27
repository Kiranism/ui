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

export default function ContextMenuLinksExample() {
  return (
    <ContextMenu>
      <ContextMenuTrigger
        tabIndex={0}
        aria-label="Open context actions"
        className="flex h-32 w-full max-w-sm items-center justify-center rounded-lg border border-dashed text-sm text-muted-foreground"
      >
        Right-click for resources
      </ContextMenuTrigger>
      <ContextMenuContent className="min-w-44">
        {[
          ["Docs", "/docs"],
          ["Component guides", "/docs/components/input"],
          ["Variations", "/variations"],
        ].map(([label, href]) => (
          <ContextMenuItem key={href} render={<Link href={href} />}>
            {label}
          </ContextMenuItem>
        ))}
      </ContextMenuContent>
    </ContextMenu>
  )
}
