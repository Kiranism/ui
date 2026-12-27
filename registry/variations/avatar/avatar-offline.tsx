/**
 * @title Avatar with offline status
 * @description Use a muted presence dot to mark a member as offline.
 * @tags identity, status
 */
"use client"

import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"

export default function MemberStatusAvatar() {
  return (
    <Avatar size="lg">
      <AvatarImage
        src="https://images.unsplash.com/photo-1642243947382-524cecf14085?auto=format&fit=crop&crop=faces&w=96&h=96&q=75"
        alt="Riley Morgan"
      />
      <AvatarFallback>
        <span aria-hidden="true">RM</span>
        <span className="sr-only">Riley Morgan</span>
      </AvatarFallback>
      <AvatarBadge className="bg-muted-foreground">
        <span className="sr-only">Offline</span>
      </AvatarBadge>
    </Avatar>
  )
}
