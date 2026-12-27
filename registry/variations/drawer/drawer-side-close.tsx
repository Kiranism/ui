/**
 * @title Side drawer with a close button
 * @description Open a right-side notifications panel with a close button in the corner.
 * @tags drawer, overlay, navigation
 */
"use client"

import {
  Drawer,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { DrawerBody, DrawerSurface } from "@/registry/components/drawer-surface"
import { Button } from "@/components/ui/button"

export default function Example() {
  return (
    <Drawer swipeDirection="right">
      <DrawerTrigger render={<Button variant="outline" />}>
        Open notifications
      </DrawerTrigger>
      <DrawerSurface closeButton>
        <DrawerHeader className="pe-12">
          <DrawerTitle>Notifications</DrawerTitle>
          <DrawerDescription>
            Workspace updates and reminders.
          </DrawerDescription>
        </DrawerHeader>
        <DrawerBody>
          <ul className="divide-y">
            {[
              "The project brief was updated.",
              "Design review starts at 10:30.",
              "You have two pending invitations.",
            ].map((update) => (
              <li key={update} className="py-3">
                {update}
              </li>
            ))}
          </ul>
        </DrawerBody>
      </DrawerSurface>
    </Drawer>
  )
}
