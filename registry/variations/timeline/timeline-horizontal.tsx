/**
 * @title Horizontal roadmap
 * @description Milestones in a row; Left and Right move between them.
 * @tags roadmap, project, status
 */
"use client"

import {
  Timeline,
  TimelineConnector,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from "@/registry/components/timeline"

const milestones = [
  {
    status: "complete",
    title: "Kickoff",
    dateTime: "2026-01",
    time: "January",
  },
  {
    status: "complete",
    title: "Design review",
    dateTime: "2026-03",
    time: "March",
  },
  { status: "current", title: "Beta", dateTime: "2026-06", time: "June" },
  {
    status: "upcoming",
    title: "Launch",
    dateTime: "2026-09",
    time: "September",
  },
] as const

export default function TimelineHorizontal() {
  return (
    <div className="w-full max-w-xl overflow-x-auto">
      <Timeline
        orientation="horizontal"
        loop={false}
        aria-label="Roadmap"
        className="min-w-md"
      >
        {milestones.map((milestone) => (
          <TimelineItem key={milestone.title} status={milestone.status}>
            <TimelineMarker />
            <TimelineConnector />
            <TimelineTitle>{milestone.title}</TimelineTitle>
            <TimelineTime dateTime={milestone.dateTime}>
              {milestone.time}
            </TimelineTime>
          </TimelineItem>
        ))}
      </Timeline>
    </div>
  )
}
