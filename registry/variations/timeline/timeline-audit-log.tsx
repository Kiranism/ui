/**
 * @title Audit log
 * @description Compact rows with actor, action, target and where it came from.
 * @tags dashboard, security, settings
 */
"use client"

import { Badge } from "@/components/ui/badge"
import {
  Timeline,
  TimelineConnector,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from "@/registry/components/timeline"

const entries = [
  {
    id: "e1",
    actor: "ava@northwind.co",
    action: "api_key.created",
    target: "Production key",
    ip: "203.0.113.24",
    dateTime: "2026-12-10T14:58:12Z",
    time: "14:58:12",
  },
  {
    id: "e2",
    actor: "noah@northwind.co",
    action: "member.role_changed",
    target: "Mia Garcia to Admin",
    ip: "198.51.100.7",
    dateTime: "2026-12-10T13:02:40Z",
    time: "13:02:40",
  },
  {
    id: "e3",
    actor: "system",
    action: "sso.enforced",
    target: "Okta",
    ip: null,
    dateTime: "2026-12-10T09:00:00Z",
    time: "09:00:00",
  },
  {
    id: "e4",
    actor: "mia@northwind.co",
    action: "export.downloaded",
    target: "customers.csv",
    ip: "192.0.2.115",
    dateTime: "2026-12-09T18:44:03Z",
    time: "Dec 9",
  },
]

export default function TimelineAuditLog() {
  return (
    <Timeline aria-label="Audit log" className="w-full max-w-lg">
      {entries.map((entry) => (
        <TimelineItem key={entry.id} className="pb-4">
          <TimelineMarker />
          <TimelineConnector className="top-6" />
          <div className="flex min-w-0 items-center gap-2">
            <TimelineTitle className="min-w-0 truncate font-mono text-xs leading-6 font-normal">
              {entry.action}
            </TimelineTitle>
            <TimelineTime
              dateTime={entry.dateTime}
              className="ms-auto shrink-0 font-mono"
            >
              {entry.time}
            </TimelineTime>
          </div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
            <span className="text-foreground">{entry.actor}</span>
            <span aria-hidden="true">·</span>
            <span>{entry.target}</span>
            {entry.ip && (
              <Badge variant="secondary" className="font-mono">
                <span className="sr-only">IP </span>
                {entry.ip}
              </Badge>
            )}
          </div>
        </TimelineItem>
      ))}
    </Timeline>
  )
}
