"use client"

import * as React from "react"
import {
  shortcuts,
  useShortcut,
  useShortcutHint,
  type ShortcutInfo,
} from "@ui-sdk/react/shortcuts"
import { SearchIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Kbd } from "@/components/ui/kbd"

/**
 * A help screen for the page's keyboard shortcuts, read from UI SDK's
 * shortcut registry. Register shortcuts anywhere with `useShortcut(keys,
 * run, { description })`; this dialog opens on `?` and lists the ones that
 * can run right now (`shortcuts.list()` leaves out paused, out-of-scope and
 * `when: false` ones), grouped by `scope`. Nothing here is hand-written.
 */

type ShortcutsDialogProps = {
  /** Keys that open it. Defaults to `?`. */
  keys?: string
  /** Names for each `scope`, like `{ inbox: "Inbox" }`. Unscoped ones show as "General". */
  scopeLabels?: Record<string, string>
  title?: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  /** A control that opens it too, like a help button. */
  trigger?: React.ReactElement
}

function ShortcutsDialog({
  keys = "?",
  scopeLabels,
  title = "Keyboard shortcuts",
  open: openProp,
  onOpenChange,
  trigger,
}: ShortcutsDialogProps) {
  const [openState, setOpenState] = React.useState(false)
  const open = openProp ?? openState
  // Read when it opens, before the dialog's own layer hides the page's.
  const [list, setList] = React.useState<ShortcutInfo[]>([])
  const [query, setQuery] = React.useState("")

  const setOpen = (next: boolean) => {
    if (next) {
      setList(shortcuts.list())
      setQuery("")
    }
    setOpenState(next)
    onOpenChange?.(next)
  }

  useShortcut(keys, () => setOpen(!open), {
    description: "Show keyboard shortcuts",
  })
  const hint = useShortcutHint(keys)

  const groups = React.useMemo(() => {
    const needle = query.trim().toLowerCase()
    const map = new Map<string, ShortcutInfo[]>()
    for (const item of list) {
      if (
        needle &&
        !`${item.description ?? ""} ${item.hint}`.toLowerCase().includes(needle)
      )
        continue
      const group = item.scope
        ? (scopeLabels?.[item.scope] ?? item.scope)
        : "General"
      map.set(group, [...(map.get(group) ?? []), item])
    }
    return [...map.entries()]
  }, [list, query, scopeLabels])

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {trigger &&
        React.cloneElement(
          trigger as React.ReactElement<{
            onClick?: () => void
            "aria-keyshortcuts"?: string
            title?: string
          }>,
          {
            onClick: () => setOpen(true),
            "aria-keyshortcuts": hint.ariaKeyshortcuts,
            title: `${title} (${hint.text})`,
          }
        )}
      <DialogContent className="flex max-h-[min(36rem,85svh)] flex-col gap-3 sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>
            What the keys do on this page right now.
          </DialogDescription>
        </DialogHeader>
        <div className="relative">
          <SearchIcon
            aria-hidden
            className="pointer-events-none absolute start-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            type="search"
            aria-label="Filter shortcuts"
            placeholder="Filter"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="ps-8"
          />
        </div>
        <div className="-mx-6 flex-1 overflow-y-auto overscroll-contain px-6">
          {groups.length === 0 && (
            <p className="py-6 text-center text-sm text-muted-foreground">
              No shortcuts match.
            </p>
          )}
          {groups.map(([group, items]) => (
            <section key={group} className="py-2 first:pt-0">
              <h3 className="pb-1 text-xs font-medium text-muted-foreground">
                {group}
              </h3>
              <dl className="flex flex-col">
                {items.map((item) => (
                  <div
                    key={`${item.scope ?? ""}:${item.keys}`}
                    className={cn(
                      "flex items-center justify-between gap-4 border-b py-2 text-sm last:border-0"
                    )}
                  >
                    <dt>{item.description ?? item.keys}</dt>
                    <dd>
                      <Kbd aria-label={item.ariaKeyshortcuts}>{item.hint}</Kbd>
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}

export { ShortcutsDialog }
