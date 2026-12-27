/**
 * @title Scroll area with fading edges
 * @description Reveal edge fades only where more activity can be scrolled into view.
 * @tags layout, scrolling
 */
"use client"

import {
  ScrollArea,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaViewport,
} from "@ui-sdk/react/scroll-area"

const events = [
  "Billing contact updated",
  "New workspace member",
  "Quarterly report exported",
  "Permissions revised",
  "Archived project restored",
  "Support request resolved",
  "Backup completed",
  "Invoice published",
  "Webhook disabled",
  "Delivery retried",
]

export default function ActivityScrollArea() {
  return (
    <ScrollArea
      className="group relative h-52 w-full max-w-sm overflow-hidden rounded-lg border"
      type="auto"
    >
      <ScrollAreaViewport
        tabIndex={0}
        aria-label="Workspace activity"
        className="size-full outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
      >
        <ol className="divide-y px-4 py-2 text-sm">
          {events.map((event) => (
            <li key={event} className="py-2.5">
              {event}
            </li>
          ))}
        </ol>
      </ScrollAreaViewport>
      <ScrollAreaScrollbar className="absolute inset-y-1 end-0 z-10 flex w-2 touch-none p-0.5 opacity-0 data-[visible]:opacity-100">
        <ScrollAreaThumb className="flex-1 rounded-full bg-border" />
      </ScrollAreaScrollbar>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-8 rounded-t-lg bg-linear-to-b from-background to-transparent group-data-at-y-start:hidden"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-8 rounded-b-lg bg-linear-to-t from-background to-transparent group-data-at-y-end:hidden"
      />
    </ScrollArea>
  )
}
