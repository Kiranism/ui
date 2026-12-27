/**
 * @title Menu with labeled groups
 * @description Separate account and support actions into labeled menu groups.
 * @tags menu, navigation, controls
 */
"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuContent,
  DropdownMenuSeparator,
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
          <DropdownMenuGroup>
            <DropdownMenuLabel>Account</DropdownMenuLabel>
            <DropdownMenuItem value="Profile">Profile</DropdownMenuItem>
            <DropdownMenuItem value="Billing">Billing</DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuLabel>Support</DropdownMenuLabel>
            <DropdownMenuItem value="Docs">Docs</DropdownMenuItem>
            <DropdownMenuItem value="Contact">Contact</DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <output className="text-xs text-muted-foreground">
        {action && `Selected: ${action}`}
      </output>
    </div>
  )
}
