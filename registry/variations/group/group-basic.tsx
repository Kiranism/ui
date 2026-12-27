/**
 * @title Button group with overflow
 * @description Join related actions with an overflow menu.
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

export default function DocumentActions() {
  const [selection, choose] = useState("")
  return (
    <div className="grid justify-items-center gap-2">
      <ButtonGroup aria-label="Document actions">
        <Button
          variant="outline"
          size="default"
          onClick={() => choose("Preview")}
        >
          Preview
        </Button>
        <ButtonGroupSeparator />
        <Button variant="outline" size="default" onClick={() => choose("Edit")}>
          Edit
        </Button>
        <ButtonGroupSeparator />

        <DropdownMenu onAction={choose}>
          <DropdownMenuTrigger
            render={
              <Button
                variant="outline"
                size="icon"
                aria-label="More document actions"
              />
            }
          >
            <ChevronDown aria-hidden="true" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {["Duplicate", "Move to folder", "Export PDF"].map((action) => (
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
