/**
 * @title Small button group
 * @description Fit the actions and their overflow menu into a compact group.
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

export default function NoteActions() {
  const [selection, choose] = useState("")
  return (
    <div className="grid justify-items-center gap-2">
      <ButtonGroup aria-label="Note actions">
        <Button variant="outline" size="sm" onClick={() => choose("Pin")}>
          Pin
        </Button>
        <ButtonGroupSeparator />
        <Button variant="outline" size="sm" onClick={() => choose("Save")}>
          Save
        </Button>
        <ButtonGroupSeparator />

        <DropdownMenu onAction={choose}>
          <DropdownMenuTrigger
            render={
              <Button
                variant="outline"
                size="icon-sm"
                aria-label="More note actions"
              />
            }
          >
            <ChevronDown aria-hidden="true" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {["Move to notes", "Copy to draft"].map((action) => (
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
