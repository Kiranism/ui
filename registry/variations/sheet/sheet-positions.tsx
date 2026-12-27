/**
 * @title Sheet positions
 * @description Open a sheet from any edge of the viewport.
 * @tags overlay, layout
 */
"use client"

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

const positions = ["left", "right", "top", "bottom"] as const

export default function SheetPositions() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {positions.map((side) => (
        <Sheet key={side}>
          <SheetTrigger render={<Button variant="outline" />}>
            Open {side}
          </SheetTrigger>
          <SheetContent side={side} showCloseButton={false}>
            <SheetHeader>
              <SheetTitle className="capitalize">{side} sheet</SheetTitle>
              <SheetDescription>
                This panel opens from the {side} edge.
              </SheetDescription>
            </SheetHeader>
            <SheetFooter>
              <SheetClose render={<Button variant="outline" />}>
                Close {side} sheet
              </SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      ))}
    </div>
  )
}
