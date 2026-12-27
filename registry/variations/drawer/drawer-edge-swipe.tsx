/**
 * @title Left drawer with a swipe area
 * @description Drag inward from the left edge or activate its trigger to open navigation.
 * @tags drawer, overlay, navigation
 */
"use client"

import { useState } from "react"
import { createDrawerController } from "@ui-sdk/react/drawer"
import {
  Drawer,
  DrawerClose,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { DrawerBody, DrawerSurface } from "@/registry/components/drawer-surface"
import { Button } from "@/components/ui/button"
import {
  SwipeAction,
  SwipeActions,
  SwipeContent,
  SwipeList,
  SwipeRow,
} from "@/registry/components/swipe-list"

export default function Example() {
  const [controller] = useState(createDrawerController)
  const [selected, setSelected] = useState("")
  return (
    <div className="relative flex min-h-56 w-full max-w-md items-center justify-center rounded-xl border p-5 ps-14">
      <Drawer controller={controller} modal={false} swipeDirection="left">
        <SwipeList
          aria-label="Edge swipe"
          className="absolute inset-y-0 left-0 w-10 rounded-l-xl border-e border-dashed"
          dir="ltr"
          onFullSwipe={() => {
            void controller.open()
            return true
          }}
        >
          <SwipeRow value="navigation" className="h-full">
            <SwipeActions side="start">
              <SwipeAction
                aria-label="Open navigation"
                className="w-10"
                onClick={() => void controller.open()}
              >
                Open
              </SwipeAction>
            </SwipeActions>
            <SwipeContent className="h-full bg-muted p-0">
              <DrawerTrigger
                aria-label="Open navigation from the left edge"
                className="flex size-full cursor-grab items-center justify-center text-xs text-muted-foreground [writing-mode:vertical-rl]"
              >
                Swipe edge
              </DrawerTrigger>
            </SwipeContent>
          </SwipeRow>
        </SwipeList>
        <DrawerSurface closeButton>
          <DrawerHeader>
            <DrawerTitle>Navigation</DrawerTitle>
            <DrawerDescription>Choose a destination.</DrawerDescription>
          </DrawerHeader>
          <DrawerBody>
            <nav aria-label="Edge navigation" className="grid gap-2">
              {["Home", "Profile", "Settings", "Sign out"].map((item) => (
                <DrawerClose
                  key={item}
                  render={<Button variant="ghost" className="justify-start" />}
                  onClick={() => setSelected(item)}
                >
                  {item}
                </DrawerClose>
              ))}
            </nav>
          </DrawerBody>
        </DrawerSurface>
      </Drawer>
      <div className="grid gap-2 text-center text-sm">
        <p className="max-w-56 text-muted-foreground">
          Swipe from the left edge, or select the edge to open the menu.
        </p>
        <output>{selected && `Selected: ${selected}`}</output>
      </div>
    </div>
  )
}
