/**
 * @title Avatar with a user icon
 * @description Use an accessible generic profile icon when the person's initials and photo are unavailable.
 * @tags identity, fallback
 */
"use client"

import { UserRoundIcon } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export default function AvatarIconFallback() {
  return (
    <Avatar size="lg">
      <AvatarFallback>
        <UserRoundIcon aria-hidden="true" className="size-4" />
        <span className="sr-only">Unknown member</span>
      </AvatarFallback>
    </Avatar>
  )
}
