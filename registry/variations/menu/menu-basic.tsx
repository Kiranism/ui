/**
 * @title Playback menu
 * @description Combine action groups, shortcuts, checkboxes, radio items, and a nested playlist menu.
 * @tags menu, navigation, controls
 */
"use client"

import { useState } from "react"
import { Headphones } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuShortcut,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"

const playback = [
  { label: "Rewind 10 seconds", hint: "J" },
  { label: "Play or pause", hint: "K" },
  { label: "Skip 10 seconds", hint: "L" },
]
export default function PodcastControls() {
  const [lastAction, report] = useState("")
  return (
    <div className="grid justify-items-center gap-2">
      <DropdownMenu onAction={report}>
        <DropdownMenuTrigger render={<Button variant="outline" />}>
          <Headphones aria-hidden="true" />
          Episode controls
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56">
          <DropdownMenuGroup>
            <DropdownMenuLabel>Listen</DropdownMenuLabel>
            {playback.map(({ label, hint }) => (
              <DropdownMenuItem key={hint} value={label}>
                {label}
                <DropdownMenuShortcut>{hint}</DropdownMenuShortcut>
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>Add to playlist</DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              {["Commute", "Weekend", "Research"].map((list) => (
                <DropdownMenuItem key={list} value={"Added to " + list}>
                  {list}
                </DropdownMenuItem>
              ))}
            </DropdownMenuSubContent>
          </DropdownMenuSub>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuLabel>Playback speed</DropdownMenuLabel>
            <DropdownMenuRadioGroup defaultValue="1">
              {[0.75, 1, 1.5].map((speed) => (
                <DropdownMenuRadioItem key={speed} value={String(speed)}>
                  {speed}×
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuCheckboxItem defaultChecked>
            Play next episode
          </DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem>Skip silence</DropdownMenuCheckboxItem>
        </DropdownMenuContent>
      </DropdownMenu>
      {lastAction && (
        <output className="text-sm text-muted-foreground">{lastAction}</output>
      )}
    </div>
  )
}
