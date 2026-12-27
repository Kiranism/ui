/**
 * @title Bottom drawer with a close button
 * @description Open and close a bottom sheet with a drag handle visible.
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
import { DrawerSurface } from "@/registry/components/drawer-surface"
import { Button } from "@/components/ui/button"

export default function Example() {
  return (
    <Drawer showSwipeHandle>
      <DrawerTrigger render={<Button variant="outline" />}>
        Open drawer
      </DrawerTrigger>
      <DrawerSurface>
        <DrawerHeader className="text-center">
          <DrawerTitle>Notifications</DrawerTitle>
          <DrawerDescription>
            Review and manage updates from your workspace.
          </DrawerDescription>
        </DrawerHeader>
        <DrawerFooter className="items-center pt-4">
          <DrawerClose render={<Button variant="outline" />}>Close</DrawerClose>
        </DrawerFooter>
      </DrawerSurface>
    </Drawer>
  )
}
