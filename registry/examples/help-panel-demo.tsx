"use client"
import type * as React from "react"

import { LayoutDashboardIcon, PlusIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  InfobarInset,
  InfobarProvider,
  type InfobarData,
} from "@/registry/components/infobar"
import { HelpPanel, PageHeader } from "@/registry/blocks/help-panel/help-panel"

const workspacesHelp: InfobarData = {
  title: "Workspaces",
  sections: [
    {
      title: "Overview",
      description:
        "Workspaces keep projects, members and billing separate. Switch between them from the sidebar at any time.",
      links: [{ title: "Workspace guide", url: "https://ui.shadcn.com" }],
    },
    {
      title: "Inviting members",
      description:
        "Invite teammates by email and pick a role. Admins can manage billing, members can only see the projects they're added to.",
    },
    {
      title: "Keyboard shortcut",
      description: "Press ⌘I (Ctrl+I on Windows) to toggle this panel.",
    },
  ],
}

export default function HelpPanelDemo() {
  return (
    <div className="flex min-h-svh flex-col">
      <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
        <LayoutDashboardIcon className="size-5" />
        <span className="font-semibold">Acme</span>
      </header>
      <InfobarProvider
        defaultOpen
        style={{ "--infobar-top": "3.5rem" } as React.CSSProperties}
      >
        <InfobarInset className="gap-6 p-4 md:p-6">
          <PageHeader
            title="Workspaces"
            description="Manage your workspaces and who can access them."
            info={workspacesHelp}
            actions={
              <Button>
                <PlusIcon />
                New workspace
              </Button>
            }
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {["Engineering", "Design", "Marketing", "Sales"].map((name) => (
              <div
                key={name}
                className="flex h-28 flex-col justify-between rounded-xl border p-4"
              >
                <span className="font-medium">{name}</span>
                <span className="text-sm text-muted-foreground">
                  12 members
                </span>
              </div>
            ))}
          </div>
        </InfobarInset>
        <HelpPanel />
      </InfobarProvider>
    </div>
  )
}
