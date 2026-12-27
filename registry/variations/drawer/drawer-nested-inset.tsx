/**
 * @title Nested inset side drawers
 * @description Open a team member’s details and save edits from a nested side drawer.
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

export default function Example() {
  const id = useId()
  const [editing, setEditing] = useState(false)
  const [profile, setProfile] = useState({
    name: "Maya Chen",
    email: "maya@example.com",
  })
  return (
    <Drawer swipeDirection="right">
      <DrawerTrigger render={<Button variant="outline" />}>
        Manage team member
      </DrawerTrigger>
      <DrawerSurface inset closeButton>
        <DrawerHeader className="pe-12">
          <DrawerTitle>Manage team member</DrawerTitle>
          <DrawerDescription>
            View or edit the member’s information.
          </DrawerDescription>
        </DrawerHeader>
        <DrawerBody>
          <dl className="grid gap-3">
            <div>
              <dt className="text-xs text-muted-foreground">Name</dt>
              <dd className="text-sm">{profile.name}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Email</dt>
              <dd className="text-sm">{profile.email}</dd>
            </div>
          </dl>
        </DrawerBody>
        <DrawerFooter>
          <Drawer
            swipeDirection="right"
            open={editing}
            onOpenChange={setEditing}
          >
            <DrawerTrigger render={<Button variant="outline" />}>
              Edit details
            </DrawerTrigger>
            <DrawerSurface inset>
              <DrawerHeader>
                <DrawerTitle>Edit details</DrawerTitle>
                <DrawerDescription>
                  Save changes to this member’s profile.
                </DrawerDescription>
              </DrawerHeader>
              <form
                className="flex min-h-0 flex-1 flex-col"
                onSubmit={(event) => {
                  event.preventDefault()
                  const data = new FormData(event.currentTarget)
                  setProfile({
                    name: String(data.get("name")),
                    email: String(data.get("email")),
                  })
                  setEditing(false)
                }}
              >
                <DrawerBody className="grid content-start gap-3">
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
                    <FieldLabel htmlFor={`${id}-email`}>Email</FieldLabel>
                    <Input
                      id={`${id}-email`}
                      name="email"
                      type="email"
                      defaultValue={profile.email}
                      required
                    />
                  </Field>
                </DrawerBody>
                <DrawerFooter className="flex-row justify-end">
                  <DrawerClose render={<Button variant="ghost" />}>
                    Cancel
                  </DrawerClose>
                  <Button type="submit">Save changes</Button>
                </DrawerFooter>
              </form>
            </DrawerSurface>
          </Drawer>
        </DrawerFooter>
      </DrawerSurface>
    </Drawer>
  )
}
