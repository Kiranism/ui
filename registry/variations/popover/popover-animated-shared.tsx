/**
 * @title Animated shared popover
 * @description Move a single popover between two buttons and update its content when the anchor changes.
 * @tags overlay, navigation
 */
"use client"

import * as React from "react"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
  createPopoverController,
} from "@ui-sdk/react/popover"
import { BellIcon, UserIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

const cards = [
  {
    name: "Notifications",
    description: "No new workspace notifications.",
    icon: BellIcon,
  },
  {
    name: "Profile",
    description: "You are signed in as the workspace owner.",
    icon: UserIcon,
  },
]
type Details = (typeof cards)[number]

export default function AnimatedPopover() {
  const [controller] = React.useState(() => createPopoverController<Details>())

  return (
    <>
      <div role="group" aria-label="Workspace tools" className="flex gap-2">
        {cards.map((card) => (
          <PopoverTrigger
            key={card.name}
            controller={controller}
            payload={card}
            render={
              <Button variant="outline" size="icon" aria-label={card.name} />
            }
          >
            <card.icon aria-hidden="true" />
          </PopoverTrigger>
        ))}
      </div>
      <Popover controller={controller} modal={false}>
        <PopoverContent<Details>
          sideOffset={6}
          keepMounted
          className="z-10 w-56 max-w-(--available-width) rounded-lg border bg-popover p-3 text-sm text-popover-foreground shadow-md data-ending-style:opacity-0 data-starting-style:opacity-0 motion-safe:transition-[left,top,opacity] motion-safe:duration-150"
        >
          {({ payload }) => (
            <>
              <PopoverTitle className="font-medium">
                {payload?.name ?? "Workspace details"}
              </PopoverTitle>
              {payload && (
                <PopoverDescription className="mt-1 text-muted-foreground">
                  {payload.description}
                </PopoverDescription>
              )}
            </>
          )}
        </PopoverContent>
      </Popover>
    </>
  )
}
