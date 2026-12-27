/**
 * @title Menu that opens on hover
 * @description Open a menu when the pointer rests on its trigger and keep its standard keyboard and click controls.
 * @tags menu, navigation, controls
 */
"use client"

import { useState } from "react"
import { createMenuController } from "@ui-sdk/react/menu"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { HoverCard, HoverCardTrigger } from "@/components/ui/hover-card"

export default function Example() {
  const [menu] = useState(() => createMenuController<unknown, string>())
  const [selected, setSelected] = useState("")

  return (
    <div className="grid justify-items-center gap-2">
      <DropdownMenu controller={menu} onAction={setSelected}>
        <HoverCard
          delay={180}
          open={false}
          onOpenChange={(open, details) => {
            // The hover card supplies hover intent. The menu owns the popup
            // and its focus, navigation, and dismissal.
            details.cancel()
            if (open && details.reason === "trigger-hover" && !menu.isOpen()) {
              void menu.open({
                reason: "trigger-hover",
                event: details.event,
                focus: "none",
              })
            }
          }}
        >
          <HoverCardTrigger
            render={
              <DropdownMenuTrigger render={<Button variant="outline" />} />
            }
          >
            Hover or open menu
          </HoverCardTrigger>
        </HoverCard>
        <DropdownMenuContent>
          <DropdownMenuItem value="Item one">Item one</DropdownMenuItem>
          <DropdownMenuItem value="Item two">Item two</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <output className="text-xs text-muted-foreground">
        {selected && `Selected: ${selected}`}
      </output>
    </div>
  )
}
