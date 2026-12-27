"use client"

import {
  BoldIcon,
  ItalicIcon,
  LinkIcon,
  RedoIcon,
  UnderlineIcon,
  UndoIcon,
} from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { toast } from "@/components/ui/toast"
import { Toggle } from "@/components/ui/toggle"
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarSeparator,
} from "@/registry/components/toolbar"

export default function ToolbarDemo() {
  return (
    <Toolbar aria-label="Formatting" className="rounded-lg border p-1">
      <ToolbarGroup aria-label="History">
        <ToolbarButton size="icon-sm" aria-label="Undo">
          <UndoIcon />
        </ToolbarButton>
        <ToolbarButton size="icon-sm" aria-label="Redo">
          <RedoIcon />
        </ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <Toggle size="sm" aria-label="Bold">
        <BoldIcon />
      </Toggle>
      <Toggle size="sm" aria-label="Italic">
        <ItalicIcon />
      </Toggle>
      <Toggle size="sm" aria-label="Underline">
        <UnderlineIcon />
      </Toggle>
      <ToolbarSeparator />
      <DropdownMenu>
        <ToolbarButton render={<DropdownMenuTrigger />}>Insert</ToolbarButton>
        <DropdownMenuContent>
          <DropdownMenuItem onSelect={() => toast("Inserted a table")}>
            Table
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => toast("Inserted an image")}>
            Image
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <ToolbarButton size="icon-sm" aria-label="Insert link">
        <LinkIcon />
      </ToolbarButton>
    </Toolbar>
  )
}
