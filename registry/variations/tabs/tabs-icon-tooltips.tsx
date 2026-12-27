/**
 * @title Icon tabs with tooltips
 * @description Reveal the names of icon-only tabs on hover or keyboard focus.
 * @tags navigation, dashboard
 */
"use client"

import { ChartBarIcon, InboxIcon, Settings2Icon } from "lucide-react"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function WorkspaceTabs() {
  return (
    <Tabs defaultValue="overview" className="w-full max-w-md items-start">
      <TabsList
        aria-label="Workspace sections"
        className="group-data-horizontal/tabs:h-10"
      >
        <Tooltip type="label" delay={350}>
          <TooltipTrigger
            render={
              <TabsTrigger
                value="overview"
                className="size-8 flex-none"
                aria-label="Overview"
              />
            }
          >
            <ChartBarIcon aria-hidden="true" />
          </TooltipTrigger>
          <TooltipContent>Overview</TooltipContent>
        </Tooltip>
        <Tooltip type="label" delay={350}>
          <TooltipTrigger
            render={
              <TabsTrigger
                value="updates"
                className="size-8 flex-none"
                aria-label="Updates"
              />
            }
          >
            <InboxIcon aria-hidden="true" />
          </TooltipTrigger>
          <TooltipContent>Updates</TooltipContent>
        </Tooltip>
        <Tooltip type="label" delay={350}>
          <TooltipTrigger
            render={
              <TabsTrigger
                value="settings"
                className="size-8 flex-none"
                aria-label="Settings"
              />
            }
          >
            <Settings2Icon aria-hidden="true" />
          </TooltipTrigger>
          <TooltipContent>Settings</TooltipContent>
        </Tooltip>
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
