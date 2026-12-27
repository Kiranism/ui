/**
 * @title Underlined tabs with stacked icons
 * @description Place icons above text labels in an underlined tab list.
 * @tags navigation, dashboard
 */
"use client"

import { ChartBarIcon, InboxIcon, Settings2Icon } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function WorkspaceTabs() {
  return (
    <Tabs defaultValue="overview" className="w-full max-w-md items-start">
      <TabsList
        aria-label="Workspace sections"
        variant="line"
        className="group-data-horizontal/tabs:h-auto"
      >
        <TabsTrigger value="overview" className="flex-col py-2">
          <ChartBarIcon aria-hidden="true" />
          Overview
        </TabsTrigger>
        <TabsTrigger value="updates" className="flex-col py-2">
          <InboxIcon aria-hidden="true" />
          Updates
        </TabsTrigger>
        <TabsTrigger value="settings" className="flex-col py-2">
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
