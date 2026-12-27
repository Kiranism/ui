/**
 * @title Bottom drawer with a close button
 * @description Open and close a bottom sheet with a drag handle visible.
 * @tags drawer, overlay, navigation
 */
"use client"

import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerTrigger,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerClose,
} from "@/components/ui/drawer"
import { DrawerSurface } from "@/registry/components/drawer-surface"

export default function NotificationSummary() {
  return (
    <Drawer showSwipeHandle>
      <DrawerTrigger render={<Button variant="secondary" />}>
        Open drawer
      </DrawerTrigger>
      <DrawerSurface>
        <div className="mx-auto grid w-full max-w-md gap-3 px-5 pb-6">
          <DrawerHeader>
            <DrawerTitle>Notifications</DrawerTitle>
            <DrawerDescription>Updates since your last visit</DrawerDescription>
          </DrawerHeader>
          <ul className="divide-y text-sm">
            {["Leah requested a review", "Deployment completed"].map((item) => (
              <li className="py-2" key={item}>
                {item}
              </li>
            ))}
          </ul>
          <DrawerClose render={<Button />}>Close</DrawerClose>
        </div>
      </DrawerSurface>
    </Drawer>
  )
}
