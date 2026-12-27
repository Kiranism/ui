"use client"

import * as React from "react"
import { BellIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  NotificationCard,
  type Notification,
  type NotificationAction,
} from "@/registry/components/notification-card"

type NotificationInboxProps = Omit<React.ComponentProps<"div">, "title"> & {
  notifications: Notification[]
  title?: React.ReactNode
  description?: React.ReactNode
  onMarkAsRead?: (id: string) => void
  onMarkAllAsRead?: () => void
  onAction?: (notificationId: string, action: NotificationAction) => void
}

const filters = [
  { value: "all", label: "All" },
  { value: "unread", label: "Unread" },
  { value: "read", label: "Read" },
] as const

function NotificationInbox({
  notifications,
  title = "Notifications",
  description = "View and manage all your notifications.",
  onMarkAsRead,
  onMarkAllAsRead,
  onAction,
  className,
  ...props
}: NotificationInboxProps) {
  const lists = {
    all: notifications,
    unread: notifications.filter((n) => (n.status ?? "unread") === "unread"),
    read: notifications.filter((n) => n.status === "read"),
  }

  return (
    <div
      data-slot="notification-inbox"
      className={cn("flex flex-col gap-4", className)}
      {...props}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
          {description && (
            <p className="text-sm text-muted-foreground">{description}</p>
          )}
        </div>
        {lists.unread.length > 0 && onMarkAllAsRead && (
          <Button variant="outline" size="sm" onClick={onMarkAllAsRead}>
            Mark all as read
          </Button>
        )}
      </div>
      <Tabs defaultValue="all">
        <TabsList aria-label="Filter notifications">
          {filters.map((filter) => (
            <TabsTrigger key={filter.value} value={filter.value}>
              {filter.label}
              <span className="text-muted-foreground tabular-nums">
                {lists[filter.value].length}
              </span>
            </TabsTrigger>
          ))}
        </TabsList>
        {filters.map((filter) => (
          <TabsContent key={filter.value} value={filter.value} className="mt-2">
            {lists[filter.value].length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed py-16">
                <BellIcon className="size-10 text-muted-foreground/40" />
                <p className="text-sm text-muted-foreground">
                  {filter.value === "unread"
                    ? "You're all caught up."
                    : "No notifications"}
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                {lists[filter.value].map((notification) => (
                  <NotificationCard
                    key={notification.id}
                    {...notification}
                    onMarkAsRead={onMarkAsRead}
                    onAction={onAction}
                  />
                ))}
              </div>
            )}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}

export { NotificationInbox, type NotificationInboxProps }
