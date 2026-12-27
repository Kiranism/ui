/**
 * @title Avatar with a verification badge
 * @description Overlay a check mark and announce that the member is verified.
 * @tags identity, status
 */
"use client"

import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import { CheckIcon } from "lucide-react"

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
      <AvatarBadge className="bg-primary">
        <CheckIcon aria-hidden="true" />
        <span className="sr-only">Verified</span>
      </AvatarBadge>
    </Avatar>
  )
}
