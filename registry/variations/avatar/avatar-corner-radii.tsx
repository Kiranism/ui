/**
 * @title Avatar corner radii
 * @description Use the same photo inside softly rounded, rounded-square, and circular frames.
 * @tags identity, layout
 */
"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const radii = ["rounded-md", "rounded-xl", "rounded-full"]

export default function AvatarCornerRadii() {
  return (
    <div
      role="group"
      aria-label="Avatar radius examples"
      className="flex items-center gap-3"
    >
      {radii.map((radius) => (
        <Avatar
          key={radius}
          size="lg"
          className={radius + " after:rounded-[inherit]"}
        >
          <AvatarImage
            src="https://images.unsplash.com/photo-1642243947382-524cecf14085?auto=format&fit=crop&crop=faces&w=96&h=96&q=75"
            alt="Riley Morgan"
            className="rounded-[inherit]"
          />
          <AvatarFallback className="rounded-[inherit]">
            <span aria-hidden="true">RM</span>
            <span className="sr-only">Riley Morgan</span>
          </AvatarFallback>
        </Avatar>
      ))}
    </div>
  )
}
