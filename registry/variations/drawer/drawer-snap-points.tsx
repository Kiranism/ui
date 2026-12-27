/**
 * @title Drawer with snap points
 * @description Resize a bottom drawer between a compact preview and the viewport height.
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
import { useState } from "react"
import type { SnapPoint } from "@ui-sdk/react/drawer"

export default function Example() {
  const [point, setPoint] = useState<SnapPoint>("300px")
  return (
    <Drawer
      showSwipeHandle
      snapPoints={["300px", 1]}
      snapPoint={point}
      onSnapPointChange={setPoint}
    >
      <DrawerTrigger render={<Button variant="outline" />}>
        Open resizable drawer
      </DrawerTrigger>
      <DrawerSurface className="h-[var(--visual-viewport-height,100dvh)] data-[swipe-axis=y]:max-h-none">
        <DrawerHeader>
          <DrawerTitle>Snap points</DrawerTitle>
          <DrawerDescription>
            Drag or use the resize handle to move between two heights.
          </DrawerDescription>
        </DrawerHeader>
        <DrawerBody>
          <output className="text-sm">
            {point === 1 ? "Expanded" : "Compact preview"}
          </output>
        </DrawerBody>
        <DrawerFooter>
          <DrawerClose render={<Button variant="outline" />}>Close</DrawerClose>
        </DrawerFooter>
      </DrawerSurface>
    </Drawer>
  )
}
