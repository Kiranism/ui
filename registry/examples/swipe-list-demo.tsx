"use client"

import * as React from "react"
import { ArchiveIcon, MailOpenIcon, Trash2Icon } from "lucide-react"

import {
  SwipeAction,
  SwipeActions,
  SwipeContent,
  SwipeList,
  SwipeRow,
} from "@/registry/components/swipe-list"

type Alert = { id: string; title: string; detail: string; read: boolean }

const initial: Alert[] = [
  {
    id: "a1",
    title: "Invoice #1042 paid",
    detail: "Northwind · $24,000",
    read: false,
  },
  {
    id: "a2",
    title: "Trial ending",
    detail: "Cobalt · 3 days left",
    read: false,
  },
  {
    id: "a3",
    title: "New deal assigned",
    detail: "Acme expansion · $18,500",
    read: true,
  },
  {
    id: "a4",
    title: "Usage spike",
    detail: "API calls up 240% today",
    read: false,
  },
]

export default function SwipeListDemo() {
  const [alerts, setAlerts] = React.useState(initial)
  const remove = (id: string) =>
    setAlerts((all) => all.filter((a) => a.id !== id))
  const toggleRead = (id: string) =>
    setAlerts((all) =>
      all.map((a) => (a.id === id ? { ...a, read: !a.read } : a))
    )

  return (
    <div className="w-full max-w-sm overflow-hidden rounded-xl border">
      <SwipeList
        aria-label="Alerts"
        // A long swipe left archives at once.
        onFullSwipe={(id, side) => {
          if (side !== "end") return false
          remove(id)
          return true
        }}
      >
        {alerts.map((alert) => (
          <SwipeRow
            key={alert.id}
            value={alert.id}
            aria-label={alert.title}
            // A long swipe stretches Archive's colour across the gap.
            className="has-[[data-full]]:bg-muted"
          >
            <SwipeActions side="start">
              <SwipeAction
                variant="secondary"
                onClick={() => toggleRead(alert.id)}
              >
                <MailOpenIcon />
                {alert.read ? "Unread" : "Read"}
              </SwipeAction>
            </SwipeActions>
            <SwipeActions side="end">
              <SwipeAction
                variant="outline"
                className="border-0 bg-muted"
                onClick={() => remove(alert.id)}
              >
                <ArchiveIcon />
                Archive
              </SwipeAction>
              <SwipeAction
                variant="destructive"
                onClick={() => remove(alert.id)}
              >
                <Trash2Icon />
                Delete
              </SwipeAction>
            </SwipeActions>
            <SwipeContent>
              <span
                aria-label={alert.read ? undefined : "Unread"}
                className={
                  alert.read ? "size-2" : "size-2 rounded-full bg-primary"
                }
              />
              <span className="flex min-w-0 flex-col">
                <span className="truncate text-sm font-medium">
                  {alert.title}
                </span>
                <span className="truncate text-xs text-muted-foreground">
                  {alert.detail}
                </span>
              </span>
            </SwipeContent>
          </SwipeRow>
        ))}
        {alerts.length === 0 && (
          <p className="p-6 text-center text-sm text-muted-foreground">
            All caught up
          </p>
        )}
      </SwipeList>
    </div>
  )
}
