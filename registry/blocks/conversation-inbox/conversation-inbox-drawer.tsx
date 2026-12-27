"use client"

import { useState, useSyncExternalStore, type ComponentProps } from "react"
import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { XIcon } from "lucide-react"
import { ConversationInbox } from "./conversation-inbox"
import { cn } from "@/lib/utils"

const desktopQuery = "(min-width: 48rem)"

function subscribeToViewport(notify: () => void) {
  const viewport = window.matchMedia(desktopQuery)
  viewport.addEventListener("change", notify)
  return () => viewport.removeEventListener("change", notify)
}

function desktopSnapshot() {
  return window.matchMedia(desktopQuery).matches
}

export function ConversationInboxDrawer({
  triggerLabel = "Open chat",
  ...props
}: ComponentProps<typeof ConversationInbox> & { triggerLabel?: string }) {
  const desktop = useSyncExternalStore(
    subscribeToViewport,
    desktopSnapshot,
    () => false
  )
  const [hasOpened, setHasOpened] = useState(false)
  return (
    <Drawer
      swipeDirection={desktop ? "right" : "down"}
      showSwipeHandle
      onOpenChange={(open) => {
        if (open) setHasOpened(true)
      }}
    >
      <DrawerTrigger render={<Button variant="outline" />}>
        {triggerLabel}
      </DrawerTrigger>
      <DrawerContent
        keepMounted={hasOpened}
        className="data-[swipe-axis=x]:w-full data-[swipe-axis=y]:max-h-[92dvh] data-[swipe-axis=x]:sm:max-w-3xl"
      >
        <DrawerHeader className="flex-row items-center justify-between gap-3 border-b px-3 py-2 text-start">
          <div>
            <DrawerTitle>Chat</DrawerTitle>
            <DrawerDescription>
              Read and reply to your conversations.
            </DrawerDescription>
          </div>
          <DrawerClose
            render={
              <Button variant="ghost" size="icon-sm" aria-label="Close chat" />
            }
          >
            <XIcon aria-hidden="true" />
          </DrawerClose>
        </DrawerHeader>
        <ConversationInbox
          {...props}
          className={cn(
            "min-h-0 flex-1 rounded-none border-0",
            props.className
          )}
        />
      </DrawerContent>
    </Drawer>
  )
}
