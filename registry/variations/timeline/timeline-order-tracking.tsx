/**
 * @title Order tracking
 * @description Complete, current and upcoming steps, with the current one announced.
 * @tags dashboard, e-commerce, status
 */
"use client"

import { CheckIcon } from "lucide-react"

import {
  Timeline,
  TimelineConnector,
  TimelineDescription,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from "@/registry/components/timeline"

const steps = [
  {
    status: "complete",
    title: "Order placed",
    time: "Dec 7, 9:14 AM",
    dateTime: "2026-12-07T09:14",
  },
  {
    status: "complete",
    title: "Packed",
    time: "Dec 8, 3:40 PM",
    dateTime: "2026-12-08T15:40",
  },
  {
    status: "current",
    title: "In transit",
    time: "Dec 9, 7:02 AM",
    dateTime: "2026-12-09T07:02",
    description: "Left the Reno sorting center. Tracking 1Z 84A 902 33.",
  },
  { status: "upcoming", title: "Out for delivery" },
  { status: "upcoming", title: "Delivered", description: "Expected Dec 12" },
] as const

export default function TimelineOrderTracking() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4 rounded-xl border p-5">
      <div className="flex items-baseline justify-between">
        <span className="text-sm font-medium">Order #10482</span>
        <span className="text-xs text-muted-foreground">3 items</span>
      </div>
      <Timeline aria-label="Shipping progress">
        {steps.map((step) => (
          <TimelineItem key={step.title} status={step.status}>
            <TimelineMarker>
              {step.status === "complete" && <CheckIcon aria-hidden="true" />}
            </TimelineMarker>
            <TimelineConnector />
            <TimelineTitle>{step.title}</TimelineTitle>
            {"dateTime" in step && (
              <TimelineTime dateTime={step.dateTime}>{step.time}</TimelineTime>
            )}
            {"description" in step && (
              <TimelineDescription>{step.description}</TimelineDescription>
            )}
          </TimelineItem>
        ))}
      </Timeline>
    </div>
  )
}
