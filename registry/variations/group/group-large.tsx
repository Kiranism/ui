/**
 * @title Large button group
 * @description Give adjacent actions and their overflow menu larger targets.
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

export default function RecordingActions() {
  const [selection, choose] = useState("")
  return (
    <div className="grid justify-items-center gap-2">
      <ButtonGroup aria-label="Recording actions">
        <Button variant="outline" size="lg" onClick={() => choose("Play")}>
          Play
        </Button>
        <ButtonGroupSeparator />
        <Button variant="outline" size="lg" onClick={() => choose("Queue")}>
          Queue
        </Button>
        <ButtonGroupSeparator />

        <DropdownMenu onAction={choose}>
          <DropdownMenuTrigger
            render={
              <Button
                variant="outline"
                size="icon-lg"
                aria-label="More recording actions"
              />
            }
          >
            <ChevronDown aria-hidden="true" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {["Play next", "Add to favorites"].map((action) => (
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
