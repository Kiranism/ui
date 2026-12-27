/**
 * @title Inset sheet
 * @description Place a profile editor in a floating sheet with a margin around it.
 * @tags overlay, settings
 */
"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

import { Input } from "@/components/ui/input"

export default function ProfileEditorSheet() {
  const [open, setOpen] = React.useState(false)
  const [profile, setProfile] = React.useState({
    name: "Atlas Studio",
    handle: "atlas-studio",
  })

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger render={<Button variant="outline" />}>
          Edit workspace profile
        </SheetTrigger>
        <SheetContent className="rounded-xl border data-[side=right]:inset-y-3 data-[side=right]:right-3 data-[side=right]:h-auto">
          <SheetHeader className="pr-12">
            <SheetTitle>Workspace profile</SheetTitle>
            <SheetDescription>
              Change how your workspace appears to its members.
            </SheetDescription>
          </SheetHeader>
          <form
            className="flex flex-1 flex-col gap-4"
            onSubmit={(event) => {
              event.preventDefault()
              const data = new FormData(event.currentTarget)
              setProfile({
                name: String(data.get("name")),
                handle: String(data.get("handle")),
              })
              setOpen(false)
            }}
          >
            <div className="grid gap-4 px-4">
              <label className="grid gap-2 text-sm font-medium">
                Display name
                <Input name="name" defaultValue={profile.name} required />
              </label>
              <label className="grid gap-2 text-sm font-medium">
                Workspace handle
                <Input name="handle" defaultValue={profile.handle} required />
              </label>
            </div>
            <SheetFooter>
              <Button type="submit">Save profile</Button>
              <SheetClose render={<Button variant="outline" />}>
                Cancel
              </SheetClose>
            </SheetFooter>
          </form>
        </SheetContent>
      </Sheet>
      <p role="status" className="text-sm text-muted-foreground">
        {profile.name} · @{profile.handle}
      </p>
    </div>
  )
}
