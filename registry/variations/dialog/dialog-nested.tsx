/**
 * @title Nested dialogs
 * @description Open an editor from another dialog, save an update, and return to the parent dialog.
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

export default function NestedDialogs() {
  const [name, setName] = React.useState("Sam Rivera")
  const [editing, setEditing] = React.useState(false)

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        Manage team member
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Team member</DialogTitle>
          <DialogDescription>
            View details for this workspace member.
          </DialogDescription>
        </DialogHeader>
        <p className="text-sm font-medium" role="status">
          {name}
        </p>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>Done</DialogClose>
          <Dialog open={editing} onOpenChange={setEditing}>
            <DialogTrigger render={<Button />}>
              Edit member details
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Edit member details</DialogTitle>
                <DialogDescription>
                  Change the name shown in the team roster.
                </DialogDescription>
              </DialogHeader>
              <form
                className="grid gap-4"
                onSubmit={(event) => {
                  event.preventDefault()
                  const data = new FormData(event.currentTarget)
                  setName(String(data.get("name")).trim())
                  setEditing(false)
                }}
              >
                <label className="grid gap-1.5 text-sm font-medium">
                  Member name
                  <Input
                    name="name"
                    defaultValue={name}
                    required
                    pattern=".*[^ ].*"
                  />
                </label>
                <DialogFooter>
                  <DialogClose render={<Button variant="outline" />}>
                    Cancel edit
                  </DialogClose>
                  <Button type="submit">Save member</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
