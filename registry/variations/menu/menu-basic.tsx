/**
 * @title Playback menu
 * @description Combine action groups, shortcuts, checkboxes, radio items, and a nested playlist menu.
 * @tags menu, navigation, controls
 */
"use client"

import { useState } from "react"
import { MenuSwitchItem } from "@/registry/components/menu-switch-item"
import {
  PauseIcon,
  PlayIcon,
  SkipBackIcon,
  SkipForwardIcon,
  TrashIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function Particle() {
  const [action, setAction] = useState("")
  return (
    <div className="grid w-full justify-items-center gap-2">
      <DropdownMenu onAction={setAction}>
        <DropdownMenuTrigger render={<Button variant="outline" />}>
          Open menu
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuGroup>
            <DropdownMenuLabel>Playback</DropdownMenuLabel>
            <DropdownMenuItem value="Play">
              <PlayIcon aria-hidden="true" />
              Play
              <DropdownMenuShortcut>⌘P</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem disabled value="Pause">
              <PauseIcon aria-hidden="true" />
              Pause
              <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem value="Previous">
              <SkipBackIcon aria-hidden="true" />
              Previous
              <DropdownMenuShortcut>⌘[</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem value="Next">
              <SkipForwardIcon aria-hidden="true" />
              Next
              <DropdownMenuShortcut>⌘]</DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuCheckboxItem>Shuffle</DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem>Repeat</DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem disabled>
            Enhanced Audio
          </DropdownMenuCheckboxItem>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuLabel>Sort by</DropdownMenuLabel>
            <DropdownMenuRadioGroup>
              <DropdownMenuRadioItem value="artist">
                Artist
              </DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="album">Album</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="title">Title</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <MenuSwitchItem value="auto-save">Auto save</MenuSwitchItem>
          <DropdownMenuSeparator />
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>Add to Playlist</DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem value="Jazz">Jazz</DropdownMenuItem>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>Rock</DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  <DropdownMenuItem value="Hard Rock">
                    Hard Rock
                  </DropdownMenuItem>
                  <DropdownMenuItem value="Soft Rock">
                    Soft Rock
                  </DropdownMenuItem>
                  <DropdownMenuItem value="Classic Rock">
                    Classic Rock
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem value="Metal">Metal</DropdownMenuItem>
                  <DropdownMenuItem value="Punk">Punk</DropdownMenuItem>
                  <DropdownMenuItem value="Grunge">Grunge</DropdownMenuItem>
                  <DropdownMenuItem value="Alternative">
                    Alternative
                  </DropdownMenuItem>
                  <DropdownMenuItem value="Indie">Indie</DropdownMenuItem>
                  <DropdownMenuItem value="Electronic">
                    Electronic
                  </DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
              <DropdownMenuItem value="Pop">Pop</DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" value="Delete">
            <TrashIcon aria-hidden="true" />
            Delete
            <DropdownMenuShortcut>⌘⌫</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <output className="text-xs text-muted-foreground">
        {action && `Selected: ${action}`}
      </output>
    </div>
  )
}
