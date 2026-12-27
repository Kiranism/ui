/**
 * @title Bottom drawer without a drag handle
 * @description Open and close a bottom sheet with a clean top edge.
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

export default function ReadingList() {
  return (
    <Drawer>
      <DrawerTrigger render={<Button variant="secondary" />}>
        Saved articles
      </DrawerTrigger>
      <DrawerSurface>
        <div className="mx-auto grid w-full max-w-md gap-3 px-5 pb-6">
          <DrawerHeader>
            <DrawerTitle>Reading list</DrawerTitle>
            <DrawerDescription>Continue where you left off</DrawerDescription>
          </DrawerHeader>
          <ul className="divide-y text-sm">
            {["Building a color scale", "Keyboard navigation patterns"].map(
              (item) => (
                <li className="py-2" key={item}>
                  {item}
                </li>
              )
            )}
          </ul>
          <DrawerClose render={<Button />}>Close</DrawerClose>
        </div>
      </DrawerSurface>
    </Drawer>
  )
}
