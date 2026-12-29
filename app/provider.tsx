"use client"

import type * as React from "react"
import { RootProvider } from "fumadocs-ui/provider/next"

// Docs search on ⌘K / Ctrl+K, unless a demo on the page already handled the
// keys (UI SDK shortcuts call preventDefault), so a command menu demo opens
// alone instead of together with search.
const SEARCH_HOT_KEYS = [
  {
    key: (event: KeyboardEvent) =>
      (event.metaKey || event.ctrlKey) && !event.defaultPrevented,
    display: "⌘",
  },
  { key: "k", display: "K" },
]

export function Provider({ children }: { children: React.ReactNode }) {
  return (
    <RootProvider
      search={{ hotKey: SEARCH_HOT_KEYS, options: { type: "static" } }}
    >
      {children}
    </RootProvider>
  )
}
