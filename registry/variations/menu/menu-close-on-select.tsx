/**
 * @title Menu that closes on selection
 * @description Run an account action and close the menu after choosing it.
 * @tags menu, navigation, controls
 */
"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function AccountOptions() {
  const [action, setAction] = useState("")
  return (
    <div className="grid w-full justify-items-center gap-2">
      <DropdownMenu onAction={setAction}>
        <DropdownMenuTrigger render={<Button variant="outline" />}>
          Account options
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          {["Manage devices", "Security settings", "Sign out"].map((label) => (
            <DropdownMenuItem key={label} closeOnSelect value={label}>
              {label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
      <output className="text-xs text-muted-foreground">
        {action && `Selected: ${action}`}
      </output>
    </div>
  )
}
