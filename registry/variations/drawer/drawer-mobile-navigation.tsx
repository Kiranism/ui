/**
 * @title Left drawer for mobile navigation
 * @description Open a left-side navigation panel and close it when selecting a destination.
 * @tags drawer, overlay, navigation
 */
"use client"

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
import { MenuIcon } from "lucide-react"
import { useState } from "react"

export default function Example() {
  const [selected, setSelected] = useState("")
  return (
    <div className="grid justify-items-start gap-2">
      <Drawer swipeDirection="left">
        <DrawerTrigger render={<Button variant="outline" />}>
          <MenuIcon aria-hidden="true" />
          Open navigation
        </DrawerTrigger>
        <DrawerSurface closeButton>
          <DrawerHeader>
            <DrawerTitle>Navigation</DrawerTitle>
            <DrawerDescription>Choose a destination.</DrawerDescription>
          </DrawerHeader>
          <DrawerBody>
            <nav aria-label="Mobile navigation" className="grid gap-1">
              {["Home", "Profile", "Settings", "Help", "Sign out"].map(
                (item) => (
                  <DrawerClose
                    key={item}
                    onClick={() => setSelected(item)}
                    render={
                      <Button variant="ghost" className="justify-start" />
                    }
                  >
                    {item}
                  </DrawerClose>
                )
              )}
            </nav>
          </DrawerBody>
        </DrawerSurface>
      </Drawer>
      <output className="text-sm text-muted-foreground">
        {selected && `Selected: ${selected}`}
      </output>
    </div>
  )
}
