/**
 * @title Responsive actions menu
 * @description Open a desktop dropdown or a swipeable bottom action sheet with nested playlists.
 * @tags drawer, overlay, navigation
 */
"use client"

import { useState } from "react"
import { ChevronDownIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useNarrowViewport } from "@/registry/lib/narrow-viewport"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { MenuSwitchItem } from "@/registry/components/menu-switch-item"

export default function Example() {
  const narrow = useNarrowViewport()
  const [selected, setSelected] = useState("")
  return (
    <div className="grid justify-items-center gap-2">
      <DropdownMenu
        presentation={narrow ? "sheet" : "popover"}
        onAction={setSelected}
      >
        <DropdownMenuTrigger render={<Button variant="outline" />}>
          Actions <ChevronDownIcon aria-hidden="true" />
        </DropdownMenuTrigger>
        <DropdownMenuContent className="min-w-44 data-[presentation=sheet]:max-h-[70dvh] data-[presentation=sheet]:w-full data-[presentation=sheet]:rounded-t-xl data-[presentation=sheet]:p-3">
          <DropdownMenuGroup>
            <DropdownMenuLabel>Playback</DropdownMenuLabel>
            {["Play", "Previous", "Next"].map((label) => (
              <DropdownMenuItem key={label} value={label}>
                {label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuCheckboxItem value="shuffle">
            Shuffle
          </DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem value="repeat">
            Repeat
          </DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem value="enhanced" disabled>
            Enhanced audio
          </DropdownMenuCheckboxItem>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuLabel>Sort by</DropdownMenuLabel>
            <DropdownMenuRadioGroup defaultValue="Artist">
              {["Artist", "Album", "Title"].map((label) => (
                <DropdownMenuRadioItem key={label} value={label}>
                  {label}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <MenuSwitchItem value="autosave">Auto save</MenuSwitchItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>Add to playlist</DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem value="Jazz">Jazz</DropdownMenuItem>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>Rock</DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  <DropdownMenuItem value="Classic rock">
                    Classic rock
                  </DropdownMenuItem>
                  <DropdownMenuItem value="Indie rock">
                    Indie rock
                  </DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
              <DropdownMenuItem value="Pop">Pop</DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuContent>
      </DropdownMenu>
      <output className="text-sm text-muted-foreground">
        {selected && `Selected: ${selected}`}
      </output>
    </div>
  )
}
