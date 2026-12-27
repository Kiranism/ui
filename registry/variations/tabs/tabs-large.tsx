/**
 * @title Large segmented tabs
 * @description Give the segmented control larger triggers for a spacious layout.
 * @tags navigation, dashboard
 */
"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function WorkspaceTabs() {
  return (
    <Tabs defaultValue="overview" className="w-full max-w-md items-start">
      <TabsList
        aria-label="Workspace sections"
        className="group-data-horizontal/tabs:h-11"
      >
        <TabsTrigger value="overview" className="px-3">
          Overview
        </TabsTrigger>
        <TabsTrigger value="updates" className="px-3">
          Updates
        </TabsTrigger>
        <TabsTrigger value="settings" className="px-3">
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
