/**
 * @title Context menu with a radio group
 * @description Choose one theme from a context menu.
 * @tags menu, navigation, controls
 */
"use client"

import { useState } from "react"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"

export default function PreviewTheme() {
  const [theme, setTheme] = useState("Automatic")
  return (
    <ContextMenu>
      <ContextMenuTrigger
        tabIndex={0}
        aria-label="Choose preview theme"
        className="grid gap-1 rounded-lg border p-4"
      >
        <span>Preview · {theme}</span>
        <span className="text-xs text-muted-foreground">
          Right-click to change theme
        </span>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuRadioGroup value={theme} onValueChange={setTheme}>
          {["Automatic", "Light", "Dark", "High contrast"].map((option) => (
            <ContextMenuRadioItem value={option} key={option}>
              {option}
            </ContextMenuRadioItem>
          ))}
        </ContextMenuRadioGroup>
      </ContextMenuContent>
    </ContextMenu>
  )
}
