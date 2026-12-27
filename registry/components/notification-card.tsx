"use client"

import * as React from "react"
import {
  CheckIcon,
  ClockIcon,
  CircleAlertIcon,
  ExternalLinkIcon,
  LoaderIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button as UnstyledButton } from "@ui-sdk/react/button"

export type NotificationStatus = "unread" | "read" | "archived"
export type NotificationActionType =
  "redirect" | "api_call" | "workflow" | "modal"
export type NotificationActionStyle = "primary" | "danger" | "default"

export type NotificationAction = {
  id: string
  label: string
  type: NotificationActionType
  style?: NotificationActionStyle
  /** Shows a check and disables the action, e.g. after an approval. */
  executed?: boolean
}

export type Notification = {
  id: string
  title: string
  body: string
  status?: NotificationStatus
  createdAt?: string | Date
  actions?: NotificationAction[]
}

type NotificationCardProps = Notification &
  Omit<React.ComponentProps<"article">, "id" | "title"> & {
    onMarkAsRead?: (id: string) => void
    onAction?: (notificationId: string, action: NotificationAction) => void
    /** Id of the action that is currently running. */
    loadingActionId?: string
  }

function formatRelativeTime(date: string | Date) {
  const value = new Date(date)
  const minutes = Math.floor((Date.now() - value.getTime()) / 60_000)

  if (minutes < 1) return "Just now"
  if (minutes < 60) return `${minutes}m ago`
  if (minutes < 60 * 24) return `${Math.floor(minutes / 60)}h ago`
  if (minutes < 60 * 24 * 7) return `${Math.floor(minutes / (60 * 24))}d ago`
  return value.toLocaleDateString("en-US", { month: "short", day: "numeric" })
}

const actionIcons: Record<NotificationActionType, React.ElementType> = {
  redirect: ExternalLinkIcon,
  api_call: CheckIcon,
  workflow: ClockIcon,
  modal: CircleAlertIcon,
}

function NotificationCard({
  id,
  title,
  body,
  status = "unread",
  createdAt,
  actions = [],
  onMarkAsRead,
  onAction,
  loadingActionId,
  className,
  ...props
}: NotificationCardProps) {
  const isUnread = status === "unread"

  return (
    <article
      data-slot="notification-card"
      data-status={status}
      className={cn(
        "group/notification relative w-full rounded-2xl px-4 py-3.5 transition-colors",
        isUnread ? "bg-muted" : "bg-muted/40",
        className
      )}
      {...props}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <div className="flex items-center gap-2">
            <h3
              className={cn(
                "text-[15px] leading-tight font-semibold",
                isUnread ? "text-foreground" : "text-muted-foreground"
              )}
            >
              {title}
            </h3>
            {isUnread && (
              <span
                aria-label="Unread"
                className="size-1.5 shrink-0 rounded-full bg-sky-500"
              />
            )}
          </div>
          <p
            className={cn(
              "text-[13px]",
              isUnread ? "text-muted-foreground" : "text-muted-foreground/60"
            )}
          >
            {body}
          </p>
        </div>
        {isUnread && onMarkAsRead && (
          <UnstyledButton
            type="button"
            onClick={() => onMarkAsRead(id)}
            aria-label={`Mark ${title} as read`}
            className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <CheckIcon className="size-4" />
          </UnstyledButton>
        )}
      </div>

      {(actions.length > 0 || createdAt) && (
        <div className="mt-3 flex items-end justify-between gap-3">
          <div
            className={cn(
              "flex flex-wrap items-center gap-2",
              !isUnread && "opacity-60"
            )}
          >
            {actions.map((action) => {
              const isLoading = loadingActionId === action.id
              const Icon = action.executed
                ? CheckIcon
                : actionIcons[action.type]

              return (
                <UnstyledButton
                  key={action.id}
                  type="button"
                  disabled={isLoading || action.executed}
                  onClick={() => onAction?.(id, action)}
                  className={cn(
                    "flex items-center gap-1.5 rounded-lg px-4 py-1.5 text-xs transition-colors disabled:cursor-not-allowed disabled:opacity-60",
                    action.style === "primary" &&
                      "bg-primary/10 text-primary hover:bg-primary/20",
                    action.style === "danger" &&
                      "bg-destructive/10 text-destructive hover:bg-destructive/20",
                    (!action.style || action.style === "default") &&
                      "bg-accent text-muted-foreground hover:text-foreground"
                  )}
                >
                  {isLoading ? (
                    <LoaderIcon className="size-3 animate-spin" />
                  ) : (
                    <>
                      {action.label}
                      <Icon className="size-3" strokeWidth={2.5} />
                    </>
                  )}
                </UnstyledButton>
              )
            })}
          </div>
          {createdAt && (
            <time
              dateTime={new Date(createdAt).toISOString()}
              suppressHydrationWarning
              className="shrink-0 text-[11px] text-muted-foreground/60"
            >
              {formatRelativeTime(createdAt)}
            </time>
          )}
        </div>
      )}
    </article>
  )
}

export { NotificationCard, formatRelativeTime, type NotificationCardProps }
