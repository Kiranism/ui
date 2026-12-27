/**
 * @title Avatar link
 * @description Give a photo a native link target and an accessible name.
 * @tags identity, navigation
 */
"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function ProfileAvatarLink() {
  return (
    <Avatar
      size="lg"
      className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      render={
        <a
          href="https://ui-sdk.dev/docs/react/components/avatar"
          aria-label="Open avatar documentation"
        />
      }
    >
      <AvatarImage
        src="https://images.unsplash.com/photo-1585917170055-e40d30c73414?auto=format&fit=crop&crop=faces&w=96&h=96&q=75"
        alt=""
      />
      <AvatarFallback>
        <span aria-hidden="true">JC</span>
      </AvatarFallback>
    </Avatar>
  )
}
