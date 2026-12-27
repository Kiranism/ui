/**
 * @title Vertical underlined tabs with icons
 * @description Pair a vertical edge indicator with an icon and label on every tab.
 * @tags navigation, dashboard
 */
"use client"

import { ChartBarIcon, InboxIcon, Settings2Icon } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function WorkspaceTabs() {
  return (
    <Tabs
      defaultValue="overview"
      orientation="vertical"
      className="w-full max-w-md items-start"
    >
      <TabsList aria-label="Workspace sections" variant="line">
        <TabsTrigger value="overview">
          <ChartBarIcon aria-hidden="true" />
          Overview
        </TabsTrigger>
        <TabsTrigger value="updates">
          <InboxIcon aria-hidden="true" />
          Updates
        </TabsTrigger>
        <TabsTrigger value="settings">
          <Settings2Icon aria-hidden="true" />
          Settings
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
