/**
 * @title Rounded avatar with a notification badge
 * @description Overlay an unread count on a rounded-square avatar.
 * @tags identity, notifications
 */
"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

import { Badge } from "@/components/ui/badge"

export default function NotificationsAvatar() {
  return (
    <div className="relative w-fit">
      <Avatar size="lg" className="rounded-lg after:rounded-lg">
        <AvatarImage
          src="https://images.unsplash.com/photo-1642243947382-524cecf14085?auto=format&fit=crop&crop=faces&w=96&h=96&q=75"
          alt="Riley Morgan"
          className="rounded-lg"
        />
        <AvatarFallback className="rounded-lg">
          <span aria-hidden="true">RM</span>
          <span className="sr-only">Riley Morgan</span>
        </AvatarFallback>
      </Avatar>
      <Badge className="absolute -end-1 -top-1 z-10 h-4 min-w-4 rounded-full px-1 text-[10px] tabular-nums ring-2 ring-background">
        <span aria-hidden="true">6</span>
        <span className="sr-only">6 unread notifications</span>
      </Badge>
    </div>
  )
}
