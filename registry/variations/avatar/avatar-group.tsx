/**
 * @title Overlapping avatar group
 * @description Show a compact member stack with a count for people outside the visible group.
 * @tags identity, team
 */
"use client"

import {
  Avatar,
  AvatarGroup,
  AvatarGroupCount,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"

export default function MembersAvatarGroup() {
  return (
    <AvatarGroup role="group" aria-label="Workspace members">
      <Avatar size="default" style={{ zIndex: 3 }}>
        <AvatarImage
          src="https://images.unsplash.com/photo-1642243947382-524cecf14085?auto=format&fit=crop&crop=faces&w=96&h=96&q=75"
          alt="Riley Morgan"
        />
        <AvatarFallback>
          <span aria-hidden="true">RM</span>
          <span className="sr-only">Riley Morgan</span>
        </AvatarFallback>
      </Avatar>
      <Avatar size="default" style={{ zIndex: 2 }}>
        <AvatarImage
          src="https://images.unsplash.com/photo-1585917170055-e40d30c73414?auto=format&fit=crop&crop=faces&w=96&h=96&q=75"
          alt="Jamie Chen"
        />
        <AvatarFallback>
          <span aria-hidden="true">JC</span>
          <span className="sr-only">Jamie Chen</span>
        </AvatarFallback>
      </Avatar>
      <Avatar size="default" style={{ zIndex: 1 }}>
        <AvatarImage
          src="https://images.unsplash.com/photo-1638105179350-39fa9a8b03d4?auto=format&fit=crop&crop=faces&w=96&h=96&q=75"
          alt="Avery Shah"
        />
        <AvatarFallback>
          <span aria-hidden="true">AS</span>
          <span className="sr-only">Avery Shah</span>
        </AvatarFallback>
      </Avatar>
      <AvatarGroupCount>
        <span aria-hidden="true">+2</span>
        <span className="sr-only">2 more members</span>
      </AvatarGroupCount>
    </AvatarGroup>
  )
}
