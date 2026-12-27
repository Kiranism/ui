/**
 * @title Changelog
 * @description Releases with a version badge and changes that open on demand.
 * @tags changelog, product
 */
"use client"

import { ChevronDownIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  Timeline,
  TimelineConnector,
  TimelineDescription,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from "@/registry/components/timeline"

const releases = [
  {
    version: "2.4",
    title: "Faster search",
    dateTime: "2026-12-08",
    time: "December 8",
    description: "Search now matches file contents and comments.",
    changes: [
      "Results show where the match is.",
      "Filters stay when you go back.",
      "Search is 3x faster on large workspaces.",
    ],
  },
  {
    version: "2.3",
    title: "Bulk actions",
    dateTime: "2026-11-17",
    time: "November 17",
    description: "Select rows to assign, tag or export them at once.",
    changes: ["Shift-click selects a range.", "Undo for every bulk action."],
  },
  {
    version: "2.2",
    title: "Dark mode",
    dateTime: "2026-10-30",
    time: "October 30",
    description: "Follows your system, or pick one in Settings.",
    changes: ["Charts use theme colors.", "Better contrast on badges."],
  },
]

export default function TimelineChangelog() {
  return (
    <Timeline aria-label="Changelog" className="w-full max-w-md">
      {releases.map((release) => (
        <TimelineItem key={release.version}>
          <TimelineMarker />
          <TimelineConnector />
          <div className="flex items-center gap-2">
            <TimelineTitle>{release.title}</TimelineTitle>
            <Badge variant="outline" className="font-mono">
              v{release.version}
            </Badge>
          </div>
          <TimelineTime dateTime={release.dateTime}>
            {release.time}
          </TimelineTime>
          <TimelineDescription>{release.description}</TimelineDescription>
          <Collapsible className="mt-2">
            <CollapsibleTrigger className="group/trigger flex items-center gap-1 rounded-sm text-xs font-medium text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50">
              {release.changes.length} changes
              <ChevronDownIcon
                aria-hidden="true"
                className="size-3.5 transition-transform group-data-panel-open/trigger:rotate-180 motion-reduce:transition-none"
              />
            </CollapsibleTrigger>
            <CollapsibleContent>
              <ul className="mt-2 list-disc space-y-1 ps-4 text-sm text-muted-foreground">
                {release.changes.map((change) => (
                  <li key={change}>{change}</li>
                ))}
              </ul>
            </CollapsibleContent>
          </Collapsible>
        </TimelineItem>
      ))}
    </Timeline>
  )
}
