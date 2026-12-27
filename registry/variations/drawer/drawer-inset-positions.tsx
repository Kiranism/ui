/**
 * @title Inset drawers from four edges
 * @description Open a panel from the right, left, top, or bottom of the viewport.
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

const positions = [
  { label: "Right", edge: "right" },
  { label: "Left", edge: "left" },
  { label: "Top", edge: "up" },
  { label: "Bottom", edge: "down" },
] as const
export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {positions.map(({ label, edge }) => (
        <Drawer key={edge} swipeDirection={edge}>
          <DrawerTrigger render={<Button variant="outline" />}>
            {label}
          </DrawerTrigger>
          <DrawerSurface inset>
            <DrawerHeader>
              <DrawerTitle>{label} drawer</DrawerTitle>
              <DrawerDescription>
                This panel opens from the {label.toLowerCase()} edge.
              </DrawerDescription>
            </DrawerHeader>
            <DrawerBody>
              <p>Use Escape or the close button to return to the page.</p>
            </DrawerBody>
            <DrawerFooter>
              <DrawerClose render={<Button variant="outline" />}>
                Close
              </DrawerClose>
            </DrawerFooter>
          </DrawerSurface>
        </Drawer>
      ))}
    </div>
  )
}
