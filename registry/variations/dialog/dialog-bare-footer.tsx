/**
 * @title Dialog with a bare footer
 * @description Place the form actions on the same surface as the rest of the dialog.
 * @tags overlay, settings
 */
"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import { Input } from "@/components/ui/input"

export default function ProfileFormDialog() {
  const [open, setOpen] = React.useState(false)
  const [profile, setProfile] = React.useState({
    name: "Jordan Lee",
    handle: "jordan",
  })

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger render={<Button variant="outline" />}>
          Edit profile
        </DialogTrigger>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>
              Update the name and handle shown to your team.
            </DialogDescription>
          </DialogHeader>
          <form
            className="grid gap-4"
            onSubmit={(event) => {
              event.preventDefault()
              const data = new FormData(event.currentTarget)
              setProfile({
                name: String(data.get("name")).trim(),
                handle: String(data.get("handle")).trim(),
              })
              setOpen(false)
            }}
          >
            <div className="grid gap-3">
              <label className="grid gap-1.5 text-sm font-medium">
                Display name
                <Input
                  name="name"
                  defaultValue={profile.name}
                  required
                  pattern=".*[^ ].*"
                />
              </label>
              <label className="grid gap-1.5 text-sm font-medium">
                Handle
                <Input
                  name="handle"
                  defaultValue={profile.handle}
                  required
                  pattern="[a-zA-Z0-9_]+"
                />
              </label>
            </div>
            <DialogFooter className="border-0 bg-transparent">
              <DialogClose render={<Button variant="outline" />}>
                Cancel profile changes
              </DialogClose>
              <Button type="submit">Save changes</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      <p role="status" className="text-sm text-muted-foreground">
        {profile.name} · @{profile.handle}
      </p>
    </div>
  )
}
