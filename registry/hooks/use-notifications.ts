"use client"

import * as React from "react"

import type { Notification } from "@/registry/components/notification-card"

/**
 * Local notification state with the operations the notification blocks need.
 * Swap it for your store or server data; the blocks only consume the result.
 */
export function useNotifications(initial: Notification[] = []) {
  const [notifications, setNotifications] = React.useState(initial)

  const markAsRead = React.useCallback((id: string) => {
    setNotifications((items) =>
      items.map((item) => (item.id === id ? { ...item, status: "read" } : item))
    )
  }, [])

  const markAllAsRead = React.useCallback(() => {
    setNotifications((items) =>
      items.map((item) => ({ ...item, status: "read" }))
    )
  }, [])

  const add = React.useCallback((notification: Notification) => {
    setNotifications((items) => [
      { status: "unread", ...notification },
      ...items,
    ])
  }, [])

  const remove = React.useCallback((id: string) => {
    setNotifications((items) => items.filter((item) => item.id !== id))
  }, [])

  const unreadCount = notifications.filter(
    (item) => (item.status ?? "unread") === "unread"
  ).length

  return { notifications, unreadCount, markAsRead, markAllAsRead, add, remove }
}
