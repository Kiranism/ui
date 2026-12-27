"use client"

import * as React from "react"

import {
  NotificationCard,
  type Notification,
} from "@/registry/components/notification-card"

const minutesAgo = (minutes: number) =>
  new Date(Date.now() - minutes * 60_000).toISOString()

export default function NotificationCardDemo() {
  const [items, setItems] = React.useState<Notification[]>([
    {
      id: "invite",
      title: "Invitation to Acme Inc.",
      body: "Sarah invited you to join the Design workspace.",
      createdAt: minutesAgo(12),
      actions: [
        { id: "accept", label: "Accept", type: "api_call", style: "primary" },
        { id: "decline", label: "Decline", type: "api_call", style: "danger" },
      ],
    },
    {
      id: "report",
      title: "Weekly report is ready",
      body: "Your analytics summary for last week is available.",
      status: "read",
      createdAt: minutesAgo(60 * 26),
      actions: [{ id: "open", label: "Open report", type: "redirect" }],
    },
  ])
  const [loading, setLoading] = React.useState<string>()

  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      {items.map((item) => (
        <NotificationCard
          key={item.id}
          {...item}
          loadingActionId={loading}
          onMarkAsRead={(id) =>
            setItems((all) =>
              all.map((n) => (n.id === id ? { ...n, status: "read" } : n))
            )
          }
          onAction={(id, action) => {
            setLoading(action.id)
            setTimeout(() => {
              setLoading(undefined)
              setItems((all) =>
                all.map((n) =>
                  n.id === id
                    ? {
                        ...n,
                        status: "read",
                        actions: n.actions?.map((a) => ({
                          ...a,
                          executed: a.id === action.id,
                        })),
                      }
                    : n
                )
              )
            }, 800)
          }}
        />
      ))}
    </div>
  )
}
