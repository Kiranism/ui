"use client"

import { useNotifications } from "@/registry/hooks/use-notifications"
import { NotificationInbox } from "@/registry/blocks/notification-inbox/notification-inbox"

const minutesAgo = (minutes: number) =>
  new Date(Date.now() - minutes * 60_000).toISOString()

export default function NotificationInboxDemo() {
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
      title: "New product added",
      body: '"Dashboard Pro" was added to the catalog.',
      createdAt: minutesAgo(30),
      actions: [
        {
          id: "products",
          label: "View products",
          type: "redirect",
          style: "primary",
        },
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
    {
      id: "5",
      title: "New message from Alex",
      body: '"Hey, can we sync on the overview dashboard?"',
      status: "read",
      createdAt: minutesAgo(60 * 72),
      actions: [{ id: "chat", label: "Open chat", type: "redirect" }],
    },
  ])

  return (
    <div className="mx-auto w-full max-w-3xl p-4 md:p-8">
      <NotificationInbox
        notifications={notifications}
        onMarkAsRead={markAsRead}
        onMarkAllAsRead={markAllAsRead}
        onAction={(id) => markAsRead(id)}
      />
    </div>
  )
}
