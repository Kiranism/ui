/**
 * @title With icons
 * @description An icon per kind of event, with the time on the same line as the title.
 * @tags dashboard, activity
 */
"use client"

import {
  CreditCardIcon,
  FileTextIcon,
  MailIcon,
  UserPlusIcon,
} from "lucide-react"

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
    icon: CreditCardIcon,
    title: "Payment received",
    description: "$4,800.00 for invoice INV-1042.",
    dateTime: "2026-12-09T16:20",
    time: "4:20 PM",
  },
  {
    icon: MailIcon,
    title: "Invoice sent",
    description: "Emailed to billing@northwind.co.",
    dateTime: "2026-12-02T09:05",
    time: "Dec 2",
  },
  {
    icon: FileTextIcon,
    title: "Contract signed",
    description: "Annual plan, 40 seats.",
    dateTime: "2026-11-28T11:40",
    time: "Nov 28",
  },
  {
    icon: UserPlusIcon,
    title: "Account created",
    description: "By Ava Patel from a demo request.",
    dateTime: "2026-11-21T10:12",
    time: "Nov 21",
  },
]

export default function TimelineIcons() {
  return (
    <Timeline aria-label="Account history" className="w-full max-w-sm">
      {events.map((event) => (
        <TimelineItem key={event.dateTime}>
          <TimelineMarker>
            <event.icon aria-hidden="true" />
          </TimelineMarker>
          <TimelineConnector />
          <div className="flex items-baseline justify-between gap-3">
            <TimelineTitle>{event.title}</TimelineTitle>
            <TimelineTime dateTime={event.dateTime} className="shrink-0">
              {event.time}
            </TimelineTime>
          </div>
          <TimelineDescription className="mt-0">
            {event.description}
          </TimelineDescription>
        </TimelineItem>
      ))}
    </Timeline>
  )
}
