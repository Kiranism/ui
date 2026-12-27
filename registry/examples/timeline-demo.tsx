"use client"

import {
  Timeline,
  TimelineConnector,
  TimelineDescription,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from "@/registry/components/timeline"

const events = [
  {
    title: "Deployed to production",
    dateTime: "2026-12-10T14:32",
    time: "Dec 10, 2:32 PM",
    description: "Version 2.4.1 is live in all regions.",
  },
  {
    title: "Checks passed",
    dateTime: "2026-12-10T14:18",
    time: "Dec 10, 2:18 PM",
    description: "312 tests, lint and type check.",
  },
  {
    title: "Pull request merged",
    dateTime: "2026-12-10T13:55",
    time: "Dec 10, 1:55 PM",
    description: "Faster CSV export for large tables.",
  },
]

export default function TimelineDemo() {
  return (
    <Timeline aria-label="Deploy activity" className="w-full max-w-sm">
      {events.map((event) => (
        <TimelineItem key={event.dateTime}>
          <TimelineMarker />
          <TimelineConnector />
          <TimelineTitle>{event.title}</TimelineTitle>
          <TimelineTime dateTime={event.dateTime}>{event.time}</TimelineTime>
          <TimelineDescription>{event.description}</TimelineDescription>
        </TimelineItem>
      ))}
    </Timeline>
  )
}
