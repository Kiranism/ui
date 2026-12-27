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
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function MenuGroupLabelsExample() {
  const [action, setAction] = useState("")
  return (
    <div className="grid w-full justify-items-center gap-2">
      <DropdownMenu onAction={setAction}>
        <DropdownMenuTrigger render={<Button variant="outline" />}>
          My workspace
        </DropdownMenuTrigger>
        <DropdownMenuContent className="min-w-44">
          {Object.entries({
            Account: ["Manage profile", "View invoices"],
            Support: ["Open a ticket", "Review requests"],
          }).map(([heading, actions]) => (
            <DropdownMenuGroup key={heading}>
              <DropdownMenuLabel>{heading}</DropdownMenuLabel>
              {actions.map((action) => (
                <DropdownMenuItem key={action} value={action}>
                  {action}
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
      <output className="text-xs text-muted-foreground">
        {action && `Selected: ${action}`}
      </output>
    </div>
  )
}
