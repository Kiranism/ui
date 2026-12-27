/**
 * @title Avatar button
 * @description Use a keyboard-focusable avatar to open a member profile dialog.
 * @tags identity, overlay
 */
"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export default function ProfileAvatarButton() {
  return (
    <Dialog>
      <DialogTrigger
        render={
          <Avatar
            size="lg"
            className="cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            render={
              <button type="button" aria-label="Open Riley Morgan’s profile" />
            }
          />
        }
      >
        <AvatarImage
          src="https://images.unsplash.com/photo-1642243947382-524cecf14085?auto=format&fit=crop&crop=faces&w=96&h=96&q=75"
          alt=""
        />
        <AvatarFallback>
          <span aria-hidden="true">RM</span>
        </AvatarFallback>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Riley Morgan</DialogTitle>
          <DialogDescription>Workspace administrator</DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  )
}
