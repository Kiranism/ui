/**
 * @title Repository preview card
 * @description Preview repository details on hover or focus while keeping normal link navigation.
 * @tags navigation, help
 */
"use client"

import { GitForkIcon, StarIcon } from "lucide-react"

import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"

export default function RepositoryPreview() {
  return (
    <HoverCard delay={300}>
      <HoverCardTrigger
        href="https://github.com/kiranism/next-shadcn-dashboard-starter"
        className="rounded px-2 py-1 text-sm font-medium underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring"
      >
        Kiranism dashboard starter
      </HoverCardTrigger>
      <HoverCardContent className="space-y-2" align="start">
        <p className="font-medium">Next.js dashboard starter</p>
        <p className="text-muted-foreground">
          An open-source Next.js starter with shadcn/ui, dashboard layout, and
          theme support.
        </p>
        <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <StarIcon aria-hidden="true" className="size-3" /> Public project
          </span>
          <span className="inline-flex items-center gap-1">
            <GitForkIcon aria-hidden="true" className="size-3" /> TypeScript
          </span>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}
