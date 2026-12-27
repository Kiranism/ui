/**
 * @title Responsive profile editor
 * @description Use a centered dialog at desktop widths and a bottom drawer on smaller screens.
 * @tags drawer, overlay, navigation
 */
"use client"

import { useId, useState, type FormEvent } from "react"
import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { DrawerBody, DrawerSurface } from "@/registry/components/drawer-surface"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { useNarrowViewport } from "@/registry/lib/narrow-viewport"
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

export default function Example() {
  const id = useId()
  const narrow = useNarrowViewport()
  const [open, setOpen] = useState(false)
  const [profile, setProfile] = useState({
    name: "Maya Chen",
    email: "maya@example.com",
  })
  const fields = (
    <div className="grid gap-3">
      <Field>
        <FieldLabel htmlFor={`${id}-name`}>Name</FieldLabel>
        <Input
          name="name"
          id={`${id}-name`}
          defaultValue={profile.name}
          required
        />
      </Field>
      <Field>
        <FieldLabel htmlFor={`${id}-email`}>Email</FieldLabel>
        <Input
          name="email"
          id={`${id}-email`}
          defaultValue={profile.email}
          type="email"
          required
        />
      </Field>
    </div>
  )
  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setProfile({
      name: String(form.get("name")),
      email: String(form.get("email")),
    })
    setOpen(false)
  }
  return (
    <div className="grid justify-items-start gap-2">
      {narrow ? (
        <Drawer showSwipeHandle open={open} onOpenChange={setOpen}>
          <DrawerTrigger render={<Button variant="outline" />}>
            Edit profile
          </DrawerTrigger>
          <DrawerSurface>
            <DrawerHeader>
              <DrawerTitle>Edit profile</DrawerTitle>
              <DrawerDescription>
                Update your display name and email.
              </DrawerDescription>
            </DrawerHeader>
            <form className="flex min-h-0 flex-1 flex-col" onSubmit={save}>
              <DrawerBody>{fields}</DrawerBody>
              <DrawerFooter className="flex-row justify-end">
                <DrawerClose render={<Button variant="ghost" />}>
                  Cancel
                </DrawerClose>
                <Button type="submit">Save changes</Button>
              </DrawerFooter>
            </form>
          </DrawerSurface>
        </Drawer>
      ) : (
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger render={<Button variant="outline" />}>
            Edit profile
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit profile</DialogTitle>
              <DialogDescription>
                Update your display name and email.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={save} className="grid gap-4">
              {fields}
              <DialogFooter>
                <DialogClose render={<Button variant="ghost" />}>
                  Cancel
                </DialogClose>
                <Button type="submit">Save changes</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      )}
      <output className="text-sm text-muted-foreground">
        {profile.name} · {profile.email}
      </output>
    </div>
  )
}
