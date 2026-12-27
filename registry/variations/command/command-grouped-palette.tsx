/**
 * @title Grouped command palette
 * @description Open a command dialog with a shortcut, filter suggestions, and run a command.
 * @tags command, dialog, shortcuts
 */
"use client"

import { useRef, useState } from "react"
import { useShortcut, useShortcutHint } from "@ui-sdk/react/shortcuts"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/components/ui/command"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Kbd } from "@/components/ui/kbd"

const groups = [
  {
    label: "Suggestions",
    items: [
      ["Linear", "mod+l"],
      ["Figma", "mod+f"],
      ["Slack", "mod+s"],
      ["YouTube", "mod+y"],
      ["Raycast", "mod+r"],
    ],
  },
  {
    label: "Commands",
    items: [
      ["Clipboard History", "mod+shift+c"],
      ["Import Extension", "mod+i"],
      ["Create Snippet", "mod+n"],
      ["System Preferences", "mod+,"],
      ["Window Management", "mod+shift+w"],
    ],
  },
] as const

export default function Particle() {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState("")
  const layer = useRef<HTMLDivElement>(null)
  const hint = useShortcutHint("mod+j")

  useShortcut(open ? null : "mod+j", () => setOpen(true), {
    description: "Open command palette",
  })
  useShortcut(open ? "mod+j" : null, () => setOpen(false), {
    layer,
    description: "Close command palette",
  })

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <div className="flex flex-col items-center gap-2">
        <DialogTrigger
          render={<Button variant="outline" />}
          aria-keyshortcuts={hint.ariaKeyshortcuts}
        >
          Open Command Palette
          <Kbd aria-hidden="true">{hint.text}</Kbd>
        </DialogTrigger>
        <output
          aria-label="Selected command"
          className="text-sm text-muted-foreground"
        >
          {selected && `Selected ${selected}`}
        </output>
      </div>
      <DialogContent
        ref={layer}
        showCloseButton={false}
        className="overflow-hidden p-0 sm:max-w-lg"
      >
        <DialogHeader className="sr-only">
          <DialogTitle>Command palette</DialogTitle>
          <DialogDescription>
            Find an app or a command to run.
          </DialogDescription>
        </DialogHeader>
        <Command
          autoHighlight
          onAction={(label) => {
            setSelected(label)
            setOpen(false)
          }}
        >
          <CommandInput placeholder="Search for apps and commands…" />
          <CommandEmpty className="not-data-[empty]:hidden">
            No results found.
          </CommandEmpty>
          <CommandList>
            {groups.map(({ label, items }) => (
              <CommandGroup key={label} heading={label}>
                {items.map(([name, shortcut]) => (
                  <CommandItem
                    key={name}
                    value={name}
                    label={name}
                    shortcut={shortcut}
                  >
                    <span>{name}</span>
                    <CommandShortcut />
                  </CommandItem>
                ))}
              </CommandGroup>
            ))}
          </CommandList>
          <div className="flex flex-wrap gap-3 border-t px-3 py-2 text-xs text-muted-foreground">
            <span>
              <Kbd>↑</Kbd> <Kbd>↓</Kbd> Navigate
            </span>
            <span>
              <Kbd>Enter</Kbd> Open
            </span>
            <span className="ms-auto">
              <Kbd>Esc</Kbd> Close
            </span>
          </div>
        </Command>
      </DialogContent>
    </Dialog>
  )
}
