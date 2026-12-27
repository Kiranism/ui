/**
 * @title Activity feed
 * @description Who did what to which record, with avatars, relative times and Load more.
 * @tags dashboard, activity, feed
 */
"use client"

import * as React from "react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  Timeline,
  TimelineConnector,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from "@/registry/components/timeline"

type Activity = {
  id: string
  actor: string
  action: string
  target: string
  dateTime: string
  ago: string
}

const pages: Activity[][] = [
  [
    {
      id: "a1",
      actor: "Ava Patel",
      action: "moved",
      target: "Northwind to Qualified",
      dateTime: "2026-12-10T14:58",
      ago: "2 min ago",
    },
    {
      id: "a2",
      actor: "Noah Kim",
      action: "commented on",
      target: "Invoice INV-1042",
      dateTime: "2026-12-10T14:21",
      ago: "39 min ago",
    },
    {
      id: "a3",
      actor: "Mia Garcia",
      action: "assigned",
      target: "Ticket #812 to Liam Chen",
      dateTime: "2026-12-10T12:40",
      ago: "2 hours ago",
    },
  ],
  [
    {
      id: "a4",
      actor: "Liam Chen",
      action: "closed",
      target: "Ticket #809",
      dateTime: "2026-12-10T09:15",
      ago: "6 hours ago",
    },
    {
      id: "a5",
      actor: "Sofia Rossi",
      action: "added",
      target: "3 contacts to Acme Robotics",
      dateTime: "2026-12-09T17:02",
      ago: "Yesterday",
    },
  ],
]

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
}

export default function TimelineActivityFeed() {
  const [loaded, setLoaded] = React.useState(1)
  const [busy, setBusy] = React.useState(false)
  const items = pages.slice(0, loaded).flat()
  const more = loaded < pages.length

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Timeline feed busy={busy} aria-label="Recent activity">
        {items.map((item) => (
          <TimelineItem key={item.id} value={item.id}>
            <TimelineMarker className="border-0 bg-transparent">
              <Avatar size="sm">
                <AvatarFallback className="text-[10px]">
                  {initials(item.actor)}
                </AvatarFallback>
              </Avatar>
            </TimelineMarker>
            <TimelineConnector />
            <TimelineTitle className="font-normal text-muted-foreground">
              <span className="font-medium text-foreground">{item.actor}</span>{" "}
              {item.action}{" "}
              <span className="font-medium text-foreground">{item.target}</span>
            </TimelineTitle>
            <TimelineTime dateTime={item.dateTime}>{item.ago}</TimelineTime>
          </TimelineItem>
        ))}
      </Timeline>
      {more && (
        <Button
          variant="outline"
          size="sm"
          className="self-start"
          disabled={busy}
          onClick={() => {
            setBusy(true)
            setTimeout(() => {
              setLoaded((count) => count + 1)
              setBusy(false)
            }, 600)
          }}
        >
          {busy ? "Loading" : "Load more"}
        </Button>
      )}
    </div>
  )
}
