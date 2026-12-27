/**
 * @title Avatar sizes
 * @description Compare five avatar sizes with a photo and an initials fallback.
 * @tags identity, layout
 */
"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const sizes = ["size-4", "size-6", "size-8", "size-10", "size-12"]
const fallbackSizes = [
  "text-[8px]",
  "text-xs",
  "text-sm",
  "text-sm",
  "text-base",
]

export default function AvatarSizes() {
  return (
    <div
      role="group"
      aria-label="Avatar size examples"
      className="flex flex-wrap items-end gap-2.5"
    >
      {sizes.map((size, index) => (
        <Avatar key={size} className={size}>
          <AvatarImage
            src="https://images.unsplash.com/photo-1642243947382-524cecf14085?auto=format&fit=crop&crop=faces&w=96&h=96&q=75"
            alt="Riley Morgan"
          />
          <AvatarFallback className={fallbackSizes[index]}>
            <span aria-hidden="true">RM</span>
            <span className="sr-only">Riley Morgan</span>
          </AvatarFallback>
        </Avatar>
      ))}
    </div>
  )
}
