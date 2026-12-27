/**
 * @title Rounded avatar with a top-right status
 * @description Place a presence dot at the top right of a rounded-square avatar.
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
      <AvatarBadge className="top-0 bottom-auto bg-chart-3">
        <span className="sr-only">Online</span>
      </AvatarBadge>
    </Avatar>
  )
}
