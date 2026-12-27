/**
 * @title Menu with a submenu
 * @description Open more actions in a nested menu using pointer or keyboard navigation.
 * @tags menu, navigation, controls
 */
"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuContent,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function Particle() {
  const [action, setAction] = useState("")
  return (
    <div className="grid w-full justify-items-center gap-2">
      <DropdownMenu onAction={setAction}>
        <DropdownMenuTrigger render={<Button variant="outline" />}>
          Open menu
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem value="Item one">Item one</DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>More</DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem value="Sub item A">Sub item A</DropdownMenuItem>
              <DropdownMenuItem value="Sub item B">Sub item B</DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
          <DropdownMenuItem value="Item two">Item two</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <output className="text-xs text-muted-foreground">
        {action && `Selected: ${action}`}
      </output>
    </div>
  )
}
