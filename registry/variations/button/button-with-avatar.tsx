/**
 * @title Button with an avatar
 * @description Combine a member avatar and a handle in a rounded action.
 * @tags controls, identity
 */
"use client"

import { Button } from "@/components/ui/button"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function MemberButton() {
  return (
    <Button
      className="rounded-full ps-1"
      render={<a href="https://ui-sdk.dev/docs/react/components/avatar" />}
    >
      <Avatar size="sm" aria-hidden="true">
        <AvatarImage
          src="https://images.unsplash.com/photo-1585917170055-e40d30c73414?auto=format&fit=crop&crop=faces&w=96&h=96&q=75"
          alt=""
        />
        <AvatarFallback>JC</AvatarFallback>
      </Avatar>
      @jamie
    </Button>
  )
}
