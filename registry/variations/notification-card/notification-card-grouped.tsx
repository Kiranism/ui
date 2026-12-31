/**
 * @title Notifications grouped by day
 * @description Mark individual updates or the whole feed as read and track the unread total.
 * @tags notification, inbox, bulk
 */
"use client"
import * as React from "react"
import { Button } from "@/components/ui/button"
import { NotificationCard } from "@/registry/components/notification-card"

const groups = [
  {
    day: "Today",
    items: [
      {
        id: "sync",
        title: "Catalog synced",
        body: "28 products are now up to date.",
      },
      {
        id: "reply",
        title: "New reply",
        body: "Kai commented on the launch plan.",
      },
    ],
  },
  {
    day: "Yesterday",
    items: [
      {
        id: "report",
        title: "Report ready",
        body: "Your weekly sales summary is available.",
      },
    ],
  },
]
export default function NotificationCardGrouped() {
  const [unread, setUnread] = React.useState(() =>
    groups.flatMap((group) => group.items.map((item) => item.id))
  )
  return (
    <div className="grid w-full max-w-sm gap-3">
      <div className="flex items-center justify-between gap-2">
        <span role="status" className="text-sm font-medium">
          {unread.length} unread
        </span>
        <Button
          variant="outline"
          size="xs"
          disabled={!unread.length}
          onClick={() => setUnread([])}
        >
          Mark all as read
        </Button>
      </div>
      {groups.map((group) => (
        <section key={group.day} className="grid gap-2">
          <h2 className="text-xs text-muted-foreground">{group.day}</h2>
          {group.items.map((item) => (
            <NotificationCard
              key={item.id}
              {...item}
              status={unread.includes(item.id) ? "unread" : "read"}
              onMarkAsRead={(id) =>
                setUnread((current) => current.filter((value) => value !== id))
              }
            />
          ))}
        </section>
      ))}
    </div>
  )
}
