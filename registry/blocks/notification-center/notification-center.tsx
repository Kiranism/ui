"use client"

import * as React from "react"
import { BellIcon, ChevronRightIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Separator } from "@/components/ui/separator"
import {
  NotificationCard,
  type Notification,
  type NotificationAction,
} from "@/registry/components/notification-card"

type NotificationCenterProps = {
  notifications: Notification[]
  onMarkAsRead?: (id: string) => void
  onMarkAllAsRead?: () => void
  onAction?: (notificationId: string, action: NotificationAction) => void
  /** Link to the full inbox, shown on the panel title. */
  viewAllHref?: string
  /** How many notifications the popover lists. Defaults to 5. */
  maxVisible?: number
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  triggerClassName?: string
  contentProps?: Partial<React.ComponentProps<typeof PopoverContent>>
}

function NotificationCenter({
  notifications,
  onMarkAsRead,
  onMarkAllAsRead,
  onAction,
  viewAllHref,
  maxVisible = 5,
  open,
  defaultOpen,
  onOpenChange,
  triggerClassName,
  contentProps,
}: NotificationCenterProps) {
  const unreadCount = notifications.filter(
    (item) => (item.status ?? "unread") === "unread"
  ).length
  const visible = notifications.slice(0, maxVisible)

  return (
    <Popover open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <PopoverTrigger
        className={cn(
          buttonVariants({ variant: "ghost", size: "icon" }),
          "relative",
          triggerClassName
        )}
      >
        <BellIcon />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-medium text-white tabular-nums">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
        <span className="sr-only">
          Notifications{unreadCount > 0 ? ` (${unreadCount} unread)` : ""}
        </span>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        sideOffset={8}
        {...contentProps}
        className={cn(
          "w-[calc(100vw-2rem)] gap-0 p-0 sm:w-95",
          contentProps?.className
        )}
      >
        <div className="flex items-center justify-between gap-2 px-4 py-3">
          {viewAllHref ? (
            <a href={viewAllHref} className="group flex items-center gap-1">
              <h4 className="text-sm font-semibold group-hover:underline">
                Notifications
              </h4>
              <ChevronRightIcon className="size-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
            </a>
          ) : (
            <h4 className="text-sm font-semibold">Notifications</h4>
          )}
          <div className="flex items-center gap-2">
            {unreadCount > 0 && (
              <span className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                {unreadCount} new
              </span>
            )}
            {unreadCount > 0 && onMarkAllAsRead && (
              <Button
                variant="ghost"
                size="xs"
                className="text-muted-foreground"
                onClick={onMarkAllAsRead}
              >
                Mark all as read
              </Button>
            )}
          </div>
        </div>
        <Separator />
        <div className="max-h-100 overflow-y-auto">
          {visible.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-2 py-12">
              <BellIcon className="size-8 text-muted-foreground/40" />
              <p className="text-sm text-muted-foreground">
                No notifications yet
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-1 p-2">
              {visible.map((notification) => (
                <NotificationCard
                  key={notification.id}
                  {...notification}
                  onMarkAsRead={onMarkAsRead}
                  onAction={onAction}
                />
              ))}
            </div>
          )}
        </div>
      </PopoverContent>
    </Popover>
  )
}

export { NotificationCenter, type NotificationCenterProps }
