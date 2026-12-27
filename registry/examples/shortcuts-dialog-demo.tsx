"use client"

import * as React from "react"
import { useShortcut } from "@ui-sdk/react/shortcuts"
import { KeyboardIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { ShortcutsDialog } from "@/registry/components/shortcuts-dialog"

export default function ShortcutsDialogDemo() {
  const [last, setLast] = React.useState("Press ? to see the shortcuts")
  useShortcut("c", () => setLast("New issue"), { description: "New issue" })
  useShortcut("mod+k", () => setLast("Search"), { description: "Search" })
  useShortcut("e", () => setLast("Archived"), { description: "Archive" })
  useShortcut("mod+shift+l", () => setLast("Copied link"), {
    description: "Copy link",
  })

  return (
    <div className="flex flex-col items-center gap-3">
      <ShortcutsDialog
        trigger={
          <Button variant="outline">
            <KeyboardIcon />
            Shortcuts
          </Button>
        }
      />
      <p className="text-sm text-muted-foreground" aria-live="polite">
        {last}
      </p>
    </div>
  )
}
