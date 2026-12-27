/**
 * @title Group with a disabled button
 * @description Keep surrounding actions available when one is disabled.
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

export default function DraftActions() {
  const [selection, choose] = useState("")
  return (
    <div className="grid justify-items-center gap-2">
      <ButtonGroup aria-label="Draft actions">
        <Button
          variant="outline"
          size="default"
          onClick={() => choose("Save draft")}
        >
          Save draft
        </Button>
        <ButtonGroupSeparator />
        <Button variant="outline" size="default" disabled>
          Publish
        </Button>
        <ButtonGroupSeparator />

        <DropdownMenu onAction={choose}>
          <DropdownMenuTrigger
            render={
              <Button
                variant="outline"
                size="icon"
                aria-label="More draft actions"
              />
            }
          >
            <ChevronDown aria-hidden="true" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {["Preview draft", "Discard draft"].map((action) => (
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
