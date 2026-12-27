/**
 * @title Avatar with photo and fallback
 * @description Show a member photo when available and their name and initials while it loads.
 * @tags identity, team
 */
"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function MemberPhoto() {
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
    </Avatar>
  )
}
