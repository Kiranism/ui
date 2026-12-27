/**
 * @title Drawer with scrollable terms
 * @description Scroll the terms independently while the footer actions remain visible.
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

const terms = [
  [
    "Workspace access",
    "Workspace administrators manage access and can change their team’s permissions. Use your own account when entering a shared workspace and contact an administrator if you need another permission.",
  ],
  [
    "Project content",
    "Check who can access a folder before uploading project materials. Keep project discussions in their intended workspace and ask the team before sharing documents externally.",
  ],
  [
    "Files and exports",
    "Export files from the project’s settings when you need a local copy. Your workspace administrators can help with shared files and recovery requests.",
  ],
  [
    "Notifications",
    "You can change your notification preferences at any time. Workspace notices about access and account changes may still appear in the inbox.",
  ],
  [
    "Support",
    "Use the workspace’s help menu to contact support. Include the project name and describe the issue without adding private credentials.",
  ],
]
export default function Example() {
  const [accepted, setAccepted] = useState(false)
  return (
    <div className="grid justify-items-center gap-2">
      <Drawer showSwipeHandle>
        <DrawerTrigger render={<Button variant="outline" />}>
          Review terms
        </DrawerTrigger>
        <DrawerSurface className="h-[min(72dvh,32rem)]">
          <DrawerHeader>
            <DrawerTitle>Workspace terms</DrawerTitle>
            <DrawerDescription>
              Read the terms before accepting.
            </DrawerDescription>
          </DrawerHeader>
          <DrawerBody
            tabIndex={0}
            className="border-b focus-visible:outline-2 focus-visible:outline-ring"
          >
            <div className="mx-auto max-w-xl space-y-4">
              {terms.map(([heading, text]) => (
                <section key={heading} className="grid gap-1">
                  <h3 className="font-semibold">{heading}</h3>
                  <p className="leading-relaxed text-muted-foreground">
                    {text}
                  </p>
                </section>
              ))}
            </div>
          </DrawerBody>
          <DrawerFooter className="flex-row justify-end pt-3">
            <DrawerClose render={<Button variant="outline" />}>
              Cancel
            </DrawerClose>
            <DrawerClose render={<Button />} onClick={() => setAccepted(true)}>
              Accept terms
            </DrawerClose>
          </DrawerFooter>
        </DrawerSurface>
      </Drawer>
      <output className="text-sm text-muted-foreground">
        {accepted && "Terms accepted."}
      </output>
    </div>
  )
}
