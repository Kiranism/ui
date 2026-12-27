/**
 * @title Small button group
 * @description Fit the actions and their overflow menu into a compact group.
 * @tags form, controls
 */
"use client"

import {
  ArchiveIcon,
  EditIcon,
  EllipsisIcon,
  FilesIcon,
  FilmIcon,
  ShareIcon,
  TrashIcon,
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
    <ButtonGroup aria-label="File actions">
      <Button size="sm" variant="outline">
        <FilesIcon aria-hidden="true" />
        Files
      </Button>
      <ButtonGroupSeparator />
      <Button size="sm" variant="outline">
        <FilmIcon aria-hidden="true" />
        Media
      </Button>
      <ButtonGroupSeparator />
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              aria-label="More file actions"
              size="icon-sm"
              variant="outline"
            />
          }
        >
          <EllipsisIcon aria-hidden="true" className="size-4" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem>
            <EditIcon aria-hidden="true" />
            Edit
          </DropdownMenuItem>
          <DropdownMenuItem>
            <ArchiveIcon aria-hidden="true" />
            Archive
          </DropdownMenuItem>
          <DropdownMenuItem>
            <ShareIcon aria-hidden="true" />
            Share
          </DropdownMenuItem>
          <DropdownMenuItem variant="destructive">
            <TrashIcon aria-hidden="true" />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </ButtonGroup>
  )
}
