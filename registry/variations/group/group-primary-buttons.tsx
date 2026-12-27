/**
 * @title Group with primary buttons
 * @description Join primary actions with an overflow menu.
 * @tags form, controls
 */
"use client"

import { useState } from "react"
import { ButtonGroup, ButtonGroupSeparator } from "@/components/ui/button-group"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ChevronDown } from "lucide-react"

export default function MessageActions() {
  const [selection, choose] = useState("")
  return (
    <div className="grid justify-items-center gap-2">
      <ButtonGroup aria-label="Message actions">
        <Button
          variant="default"
          size="default"
          onClick={() => choose("Reply")}
        >
          Reply
        </Button>
        <ButtonGroupSeparator />
        <Button
          variant="default"
          size="default"
          onClick={() => choose("Forward")}
        >
          Forward
        </Button>
        <ButtonGroupSeparator />

        <DropdownMenu onAction={choose}>
          <DropdownMenuTrigger
            render={
              <Button
                variant="default"
                size="icon"
                aria-label="More message actions"
              />
            }
          >
            <ChevronDown aria-hidden="true" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {["Reply to all", "Archive"].map((action) => (
              <DropdownMenuItem key={action} value={action}>
                {action}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </ButtonGroup>
      {selection && (
        <output className="text-xs text-muted-foreground">
          Selected: {selection}
        </output>
      )}
    </div>
  )
}
