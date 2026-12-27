/**
 * @title Scoped shortcuts
 * @description Inbox keys that only run while the inbox has focus, listed under their own heading next to the page-wide ones.
 * @tags keyboard, inbox
 */
"use client"

import * as React from "react"
import { shortcuts, useShortcut } from "@ui-sdk/react/shortcuts"

import { Button } from "@/components/ui/button"
import { ShortcutsDialog } from "@/registry/components/shortcuts-dialog"

const messages = ["Invoice #1042 paid", "New trial: Cobalt", "Weekly report"]

export default function ShortcutsDialogScopes() {
  const [index, setIndex] = React.useState(0)
  const [starred, setStarred] = React.useState<number[]>([])

  useShortcut(
    "j",
    () => setIndex((i) => Math.min(i + 1, messages.length - 1)),
    {
      scope: "inbox",
      repeat: true,
      description: "Next message",
    }
  )
  useShortcut("k", () => setIndex((i) => Math.max(i - 1, 0)), {
    scope: "inbox",
    repeat: true,
    description: "Previous message",
  })
  useShortcut(
    "s",
    () =>
      setStarred((all) =>
        all.includes(index) ? all.filter((i) => i !== index) : [...all, index]
      ),
    { scope: "inbox", description: "Star" }
  )
  useShortcut("mod+shift+i", () => setIndex(0), {
    description: "Back to the first message",
  })

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <div
        tabIndex={0}
        aria-label="Inbox"
        role="region"
        // The inbox keys run only while it has focus.
        onFocus={() => shortcuts.setScope("inbox", true)}
        onBlur={() => shortcuts.setScope("inbox", false)}
        className="rounded-xl border p-1 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        {messages.map((message, i) => (
          <div
            key={message}
            data-current={i === index || undefined}
            className="flex justify-between rounded-lg px-3 py-2 text-sm data-current:bg-muted"
          >
            {message}
            {starred.includes(i) && <span aria-label="Starred">★</span>}
          </div>
        ))}
      </div>
      <ShortcutsDialog
        keys="mod+/"
        scopeLabels={{ inbox: "Inbox" }}
        trigger={
          <Button variant="outline" size="sm" className="self-start">
            Shortcuts
          </Button>
        }
      />
    </div>
  )
}
