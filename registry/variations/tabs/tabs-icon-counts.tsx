/**
 * @title Icon-only tabs with a count badge
 * @description Overlay a count on an icon trigger and include the count in its accessible name.
 * @tags navigation, dashboard
 */
"use client"

import { ChartBarIcon, InboxIcon, Settings2Icon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function WorkspaceTabs() {
  return (
    <Tabs defaultValue="overview" className="w-full max-w-md items-start">
      <TabsList
        aria-label="Workspace sections"
        className="group-data-horizontal/tabs:h-10"
      >
        <TabsTrigger
          value="overview"
          className="size-8 flex-none"
          aria-label="Overview"
        >
          <ChartBarIcon aria-hidden="true" />
        </TabsTrigger>
        <TabsTrigger
          value="updates"
          className="size-8 flex-none"
          aria-label="Updates, 3 unread"
        >
          <InboxIcon aria-hidden="true" />
          <Badge
            variant="secondary"
            className="absolute -end-1 -top-1 h-4 min-w-4 px-1 text-[10px]"
            aria-hidden={true}
          >
            3
          </Badge>
        </TabsTrigger>
        <TabsTrigger
          value="settings"
          className="size-8 flex-none"
          aria-label="Settings"
        >
          <Settings2Icon aria-hidden="true" />
        </TabsTrigger>
      </TabsList>
      <TabsContent
        value="overview"
        className="rounded-lg border bg-card p-3 text-muted-foreground"
      >
        <p>Your workspace has four active projects.</p>
      </TabsContent>
      <TabsContent
        value="updates"
        className="rounded-lg border bg-card p-3 text-muted-foreground"
      >
        <p>Three project updates are waiting for review.</p>
      </TabsContent>
      <TabsContent
        value="settings"
        className="rounded-lg border bg-card p-3 text-muted-foreground"
      >
        <p>Workspace and notification preferences are managed here.</p>
      </TabsContent>
    </Tabs>
  )
}
