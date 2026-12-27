"use client"

import * as React from "react"
import {
  MonitorIcon,
  MoonIcon,
  SearchIcon,
  SunIcon,
  SunMoonIcon,
} from "lucide-react"
import { registerShortcut, useShortcut } from "@ui-sdk/react/shortcuts"
import { useTheme } from "next-themes"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { Kbd, KbdGroup } from "@/components/ui/kbd"

export type CommandMenuItem = {
  id: string
  title: string
  description?: string
  icon?: React.ElementType
  /** Key sequence that runs the item from anywhere, e.g. `["g", "d"]`. */
  shortcut?: string[]
  keywords?: string[]
  href?: string
  onSelect?: () => void
}

export type CommandMenuGroup = {
  heading: string
  items: CommandMenuItem[]
}

type CommandMenuContextValue = {
  open: boolean
  setOpen: (open: boolean) => void
  toggle: () => void
}

const CommandMenuContext = React.createContext<CommandMenuContextValue | null>(
  null
)

/** Open, close or toggle the command menu from anywhere inside the provider. */
export function useCommandMenu() {
  const context = React.useContext(CommandMenuContext)
  if (!context) {
    throw new Error("useCommandMenu must be used within <CommandMenuProvider>")
  }
  return context
}

const SEQUENCE_TIMEOUT = 800

/**
 * Runs an item when its keys are typed, one key (`["n"]`) or two in a row
 * (`["g", "d"]`). Every key goes through UI SDK's page-wide shortcut registry,
 * so they wait while someone types in a field and pause under a modal.
 */
function useKeySequences(
  items: CommandMenuItem[],
  run: (item: CommandMenuItem) => void,
  enabled: boolean
) {
  const runRef = React.useRef(run)
  React.useEffect(() => {
    runRef.current = run
  })
  const signature = items
    .map((item) => `${item.id}:${item.shortcut?.join(" ") ?? ""}`)
    .join("|")

  React.useEffect(() => {
    if (!enabled) return
    let pending: { key: string; at: number } | null = null
    const isPending = (key: string) =>
      pending?.key === key && Date.now() - pending.at < SEQUENCE_TIMEOUT
    const unregister: (() => void)[] = []
    const prefixes = new Set<string>()

    for (const item of items) {
      const keys = item.shortcut?.map((key) => key.toLowerCase())
      if (!keys?.length || keys.length > 2) continue
      if (keys.length === 1) {
        unregister.push(
          registerShortcut(keys[0], () => runRef.current(item), {
            description: item.title,
            when: () => pending === null || !isPending(pending.key),
          })
        )
        continue
      }
      const [first, second] = keys
      if (!prefixes.has(first)) {
        prefixes.add(first)
        // The first key only arms the sequence.
        unregister.push(
          registerShortcut(
            first,
            () => {
              pending = { key: first, at: Date.now() }
            },
            { when: () => pending === null || !isPending(pending.key) }
          )
        )
      }
      unregister.push(
        registerShortcut(
          second,
          () => {
            pending = null
            runRef.current(item)
          },
          {
            description: `${item.title} (${first} then ${second})`,
            when: () => isPending(first),
          }
        )
      )
    }
    return () => unregister.forEach((remove) => remove())
    // eslint-disable-next-line react-hooks/exhaustive-deps -- items by signature
  }, [enabled, signature])
}

type CommandMenuProviderProps = {
  groups: CommandMenuGroup[]
  /** How items with an `href` navigate. Pass your router, e.g. `router.push`. */
  navigate?: (href: string) => void
  /** Bind ⌘K / Ctrl+K and the item key sequences. Defaults to true. */
  enableShortcuts?: boolean
  placeholder?: string
  children?: React.ReactNode
}

function CommandMenuProvider({
  groups,
  navigate = (href) => window.location.assign(href),
  enableShortcuts = true,
  placeholder,
  children,
}: CommandMenuProviderProps) {
  const [open, setOpen] = React.useState(false)
  const toggle = React.useCallback(() => setOpen((value) => !value), [])

  const run = React.useCallback(
    (item: CommandMenuItem) => {
      setOpen(false)
      if (item.onSelect) item.onSelect()
      else if (item.href) navigate(item.href)
    },
    [navigate]
  )

  useShortcut(enableShortcuts ? "mod+k" : null, toggle, {
    description: "Open the command menu",
  })

  const allItems = React.useMemo(
    () => groups.flatMap((group) => group.items),
    [groups]
  )
  useKeySequences(allItems, run, enableShortcuts && !open)

  const value = React.useMemo(() => ({ open, setOpen, toggle }), [open, toggle])

  return (
    <CommandMenuContext.Provider value={value}>
      {children}
      <CommandDialog
        open={open}
        onOpenChange={(next) => setOpen(next)}
        title="Command menu"
        description="Search for a page or run a command"
        className="sm:max-w-xl"
      >
        <CommandMenuPanel
          groups={groups}
          onRun={run}
          placeholder={placeholder}
        />
      </CommandDialog>
    </CommandMenuContext.Provider>
  )
}

/** The palette itself. Rendered in a dialog by the provider, or inline. */
function CommandMenuPanel({
  groups,
  onRun,
  placeholder = "Type a command or search...",
  className,
}: {
  groups: CommandMenuGroup[]
  onRun: (item: CommandMenuItem) => void
  placeholder?: string
  className?: string
}) {
  return (
    <Command className={cn("rounded-none", className)}>
      <CommandInput placeholder={placeholder} />
      {/* UI SDK keeps the empty message mounted (it is a live region); hide it while there are results. */}
      <CommandEmpty className="not-data-[empty]:hidden">
        No results found.
      </CommandEmpty>
      <CommandList className="max-h-100">
        {groups.map((group) => (
          <CommandGroup key={group.heading} heading={group.heading}>
            {group.items.map((item) => {
              const Icon = item.icon
              return (
                <CommandItem
                  key={item.id}
                  value={item.id}
                  label={item.title}
                  keywords={[
                    group.heading,
                    ...(item.description ? [item.description] : []),
                    ...(item.keywords ?? []),
                  ]}
                  onSelect={() => onRun(item)}
                  className="py-2"
                >
                  {Icon && (
                    <Icon
                      aria-hidden
                      className="text-muted-foreground group-data-highlighted/command-item:text-foreground"
                    />
                  )}
                  <div className="flex min-w-0 flex-col">
                    <span className="truncate">{item.title}</span>
                    {item.description && (
                      <span className="truncate text-xs text-muted-foreground">
                        {item.description}
                      </span>
                    )}
                  </div>
                  {item.shortcut?.length ? (
                    <KbdGroup data-slot="command-shortcut" className="ml-auto">
                      {item.shortcut.map((key, index) => (
                        <Kbd key={`${key}-${index}`} className="uppercase">
                          {key}
                        </Kbd>
                      ))}
                    </KbdGroup>
                  ) : null}
                </CommandItem>
              )
            })}
          </CommandGroup>
        ))}
      </CommandList>
      <div className="flex items-center gap-3 border-t px-3 py-2 text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <Kbd>↑</Kbd>
          <Kbd>↓</Kbd>
          navigate
        </span>
        <span className="flex items-center gap-1">
          <Kbd>↵</Kbd>
          open
        </span>
        <span className="flex items-center gap-1">
          <Kbd>esc</Kbd>
          close
        </span>
      </div>
    </Command>
  )
}

/** A search field that opens the menu and advertises ⌘K. */
function CommandMenuTrigger({
  className,
  children = "Search...",
  ...props
}: Omit<React.ComponentProps<typeof Button>, "children"> & {
  children?: React.ReactNode
}) {
  const { setOpen } = useCommandMenu()

  return (
    <Button
      variant="outline"
      className={cn(
        "relative h-9 w-full justify-start bg-background font-normal text-muted-foreground shadow-none sm:pr-12 md:w-40 lg:w-64",
        className
      )}
      onClick={() => setOpen(true)}
      {...props}
    >
      <SearchIcon />
      {children}
      <KbdGroup className="absolute top-1/2 right-1.5 hidden -translate-y-1/2 sm:flex">
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
    </Button>
  )
}

/** Theme commands for the menu, powered by next-themes. */
function useThemeCommands(): CommandMenuGroup {
  const { resolvedTheme, setTheme } = useTheme()

  return {
    heading: "Theme",
    items: [
      {
        id: "theme-toggle",
        title: "Toggle dark mode",
        icon: SunMoonIcon,
        shortcut: ["d", "d"],
        onSelect: () => setTheme(resolvedTheme === "dark" ? "light" : "dark"),
      },
      {
        id: "theme-light",
        title: "Light theme",
        icon: SunIcon,
        onSelect: () => setTheme("light"),
      },
      {
        id: "theme-dark",
        title: "Dark theme",
        icon: MoonIcon,
        onSelect: () => setTheme("dark"),
      },
      {
        id: "theme-system",
        title: "System theme",
        icon: MonitorIcon,
        onSelect: () => setTheme("system"),
      },
    ],
  }
}

export {
  CommandMenuPanel,
  CommandMenuProvider,
  CommandMenuTrigger,
  useThemeCommands,
  type CommandMenuProviderProps,
}
