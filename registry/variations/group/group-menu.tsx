/**
 * @title Group with a menu
 * @description Pair a primary subscribe action with a dropdown menu.
 * @tags form, controls
 */
"use client"

import {
  ChevronDownIcon,
  DownloadIcon,
  EditIcon,
  ShareIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupSeparator } from "@/components/ui/button-group"
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function Particle() {
  return (
    <ButtonGroup aria-label="Subscription actions">
      <Button>Subscribe</Button>
      <ButtonGroupSeparator className="bg-primary/72" />
      <DropdownMenu>
        <DropdownMenuTrigger
          render={<Button aria-label="More subscription options" size="icon" />}
        >
          <ChevronDownIcon aria-hidden="true" className="size-4" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem>
            <ShareIcon aria-hidden="true" />
            Share link
          </DropdownMenuItem>
          <DropdownMenuItem>
            <DownloadIcon aria-hidden="true" />
            Download
          </DropdownMenuItem>
          <DropdownMenuItem>
            <EditIcon aria-hidden="true" />
            Duplicate
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </ButtonGroup>
  )
}
