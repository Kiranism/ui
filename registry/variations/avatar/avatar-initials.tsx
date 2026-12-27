/**
 * @title Initials-only avatar
 * @description Represent a member by initials when a photo is unavailable.
 * @tags identity, team
 */
"use client"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export default function InitialsAvatar() {
  return (
    <Avatar size="lg">
      <AvatarFallback>
        <span aria-hidden="true">RM</span>
        <span className="sr-only">Riley Morgan</span>
      </AvatarFallback>
    </Avatar>
  )
}
