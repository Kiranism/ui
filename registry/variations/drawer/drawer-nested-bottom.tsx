/**
 * @title Nested bottom drawers
 * @description Open each step in a new bottom drawer and return to the previous step when it closes.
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

const steps = ["First step", "Second step", "Third step"]
function Step({ index }: { index: number }) {
  const last = index === steps.length - 1
  return (
    <Drawer showSwipeHandle>
      <DrawerTrigger render={<Button variant="outline" />}>
        {index === 0 ? "Open first step" : "Continue"}
      </DrawerTrigger>
      <DrawerSurface>
        <DrawerHeader className="text-center">
          <DrawerTitle>{steps[index]}</DrawerTitle>
          <DrawerDescription>
            {last
              ? "The review is complete."
              : "Review this step before continuing."}
          </DrawerDescription>
        </DrawerHeader>
        <DrawerBody className="text-center">
          Step {index + 1} of {steps.length}
        </DrawerBody>
        <DrawerFooter className="flex-row justify-center">
          <DrawerClose render={<Button variant={last ? "default" : "ghost"} />}>
            {last ? "Done" : index === 0 ? "Cancel" : "Back"}
          </DrawerClose>
          {!last && <Step index={index + 1} />}
        </DrawerFooter>
      </DrawerSurface>
    </Drawer>
  )
}
export default function Example() {
  return <Step index={0} />
}
