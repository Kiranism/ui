"use client"

import {
  BellIcon,
  KanbanIcon,
  LayoutDashboardIcon,
  MessageSquareIcon,
  PackageIcon,
  SettingsIcon,
  UserIcon,
} from "lucide-react"

import {
  CommandMenuPanel,
  CommandMenuProvider,
  CommandMenuTrigger,
  useThemeCommands,
  type CommandMenuGroup,
} from "@/registry/blocks/command-menu/command-menu"

const navigation: CommandMenuGroup[] = [
  {
    heading: "Navigation",
    items: [
      {
        id: "dashboard",
        title: "Dashboard",
        icon: LayoutDashboardIcon,
        shortcut: ["g", "d"],
        href: "#dashboard",
      },
      {
        id: "products",
        title: "Products",
        icon: PackageIcon,
        shortcut: ["g", "p"],
        href: "#products",
      },
      {
        id: "kanban",
        title: "Kanban",
        icon: KanbanIcon,
        shortcut: ["g", "k"],
        href: "#kanban",
      },
      {
        id: "chat",
        title: "Chat",
        icon: MessageSquareIcon,
        shortcut: ["g", "c"],
        href: "#chat",
      },
    ],
  },
  {
    heading: "Account",
    items: [
      {
        id: "profile",
        title: "Profile",
        description: "Name, avatar and email",
        icon: UserIcon,
        href: "#profile",
      },
      {
        id: "notifications",
        title: "Notifications",
        icon: BellIcon,
        href: "#notifications",
      },
      {
        id: "settings",
        title: "Settings",
        icon: SettingsIcon,
        shortcut: ["g", "s"],
        href: "#settings",
      },
    ],
  },
]

export default function CommandMenuDemo() {
  const theme = useThemeCommands()
  const groups = [...navigation, theme]

  return (
    <CommandMenuProvider groups={groups}>
      <div className="flex flex-1 flex-col">
        <header className="flex h-14 items-center gap-2 border-b px-4">
          <LayoutDashboardIcon className="size-5" />
          <span className="font-semibold">Acme</span>
          <div className="ml-auto w-48 sm:w-auto">
            <CommandMenuTrigger />
          </div>
        </header>
        <div className="flex flex-1 flex-col items-center gap-4 p-4 pt-10">
          <p className="text-sm text-muted-foreground">
            Press <kbd className="font-mono">⌘K</kbd> or try{" "}
            <kbd className="font-mono">g</kbd> then{" "}
            <kbd className="font-mono">s</kbd>
          </p>
          <div className="w-full max-w-xl overflow-hidden rounded-xl shadow-lg ring-1 ring-foreground/10">
            <CommandMenuPanel
              groups={groups}
              onRun={(item) => {
                if (item.onSelect) item.onSelect()
                else if (item.href) window.location.hash = item.href
              }}
            />
          </div>
        </div>
      </div>
    </CommandMenuProvider>
  )
}
