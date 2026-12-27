/**
 * @title Profile drawers with two footer styles
 * @description Edit a profile in a side drawer with a bordered or bare footer.
 * @tags drawer, overlay, navigation
 */
"use client"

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
import { Button } from "@/components/ui/button"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { useId, useState } from "react"

function ProfileDrawer({ bare }: { bare: boolean }) {
  const [open, setOpen] = useState(false)
  const [profile, setProfile] = useState({
    name: "Taylor Kim",
    username: "taylorkim",
  })
  const id = useId()
  return (
    <Drawer swipeDirection="right" open={open} onOpenChange={setOpen}>
      <DrawerTrigger render={<Button variant="outline" />}>
        {bare ? "Bare footer" : "Default footer"}
      </DrawerTrigger>
      <DrawerSurface inset>
        <DrawerHeader>
          <DrawerTitle>Edit profile</DrawerTitle>
          <DrawerDescription>
            Change how your profile appears in the workspace.
          </DrawerDescription>
        </DrawerHeader>
        <form
          className="flex min-h-0 flex-1 flex-col"
          onSubmit={(event) => {
            event.preventDefault()
            const data = new FormData(event.currentTarget)
            setProfile({
              name: String(data.get("name")),
              username: String(data.get("username")),
            })
            setOpen(false)
          }}
        >
          <DrawerBody className="grid content-start gap-4">
            <Field>
              <FieldLabel htmlFor={`${id}-name`}>Name</FieldLabel>
              <Input
                id={`${id}-name`}
                name="name"
                defaultValue={profile.name}
                required
              />
            </Field>
            <Field>
              <FieldLabel htmlFor={`${id}-username`}>Username</FieldLabel>
              <Input
                id={`${id}-username`}
                name="username"
                defaultValue={profile.username}
                required
              />
            </Field>
          </DrawerBody>
          <DrawerFooter
            className={
              bare
                ? "flex-row justify-end pt-4"
                : "flex-row justify-end border-t bg-muted/40 pt-4"
            }
          >
            <DrawerClose render={<Button variant="ghost" />}>
              Cancel
            </DrawerClose>
            <Button type="submit">Save changes</Button>
          </DrawerFooter>
        </form>
      </DrawerSurface>
    </Drawer>
  )
}
export default function Example() {
  return (
    <div className="flex flex-wrap gap-2">
      <ProfileDrawer bare={false} />
      <ProfileDrawer bare />
    </div>
  )
}
