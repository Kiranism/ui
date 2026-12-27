"use client"

import { LayoutDashboardIcon } from "lucide-react"

import { useNotifications } from "@/registry/hooks/use-notifications"
import { NotificationCenter } from "@/registry/blocks/notification-center/notification-center"

const minutesAgo = (minutes: number) =>
  new Date(Date.now() - minutes * 60_000).toISOString()

export default function NotificationCenterDemo() {
  const { notifications, markAsRead, markAllAsRead } = useNotifications([
    {
      id: "1",
      title: "New team member joined",
      body: "Sarah Connor joined the Engineering workspace.",
      createdAt: minutesAgo(5),
      actions: [
        {
          id: "view",
          label: "View workspace",
          type: "redirect",
          style: "primary",
        },
      ],
    },
    {
      id: "2",
      title: "Deploy needs approval",
      body: "Release v2.4.0 is waiting for your review.",
      createdAt: minutesAgo(30),
      actions: [
        { id: "approve", label: "Approve", type: "api_call", style: "primary" },
        { id: "reject", label: "Reject", type: "api_call", style: "danger" },
      ],
    },
    {
      id: "3",
      title: "Billing cycle renewed",
      body: "Your Pro plan renewed. Next invoice on November 4.",
      createdAt: minutesAgo(120),
    },
    {
      id: "4",
      title: "Task assigned to you",
      body: 'You were assigned "Update dashboard analytics".',
      status: "read",
      createdAt: minutesAgo(60 * 24),
      actions: [{ id: "open", label: "Open board", type: "redirect" }],
    },
  ])

  return (
    <div className="flex flex-1 flex-col">
      <header className="flex h-14 items-center gap-2 border-b px-4">
        <LayoutDashboardIcon className="size-5" />
        <span className="font-semibold">Acme</span>
        <div className="ml-auto">
          <NotificationCenter
            notifications={notifications}
            onMarkAsRead={markAsRead}
            onMarkAllAsRead={markAllAsRead}
            onAction={(id) => markAsRead(id)}
            viewAllHref="#"
            defaultOpen
            contentProps={{ initialFocus: "none" }}
          />
        </div>
      </header>
      <div className="grid flex-1 gap-4 p-4 md:grid-cols-3">
        <div className="rounded-xl bg-muted/50 md:col-span-2" />
        <div className="rounded-xl bg-muted/50" />
      </div>
    </div>
  )
}
