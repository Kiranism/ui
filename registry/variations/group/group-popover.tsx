/**
 * @title Group with a popover
 * @description Open fork details from a joined secondary button.
 * @tags form, controls
 */
"use client"

import { useState } from "react"
import { GitFork, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverTitle,
  PopoverDescription,
} from "@/components/ui/popover"

export default function RepositoryFork() {
  const [copied, setCopied] = useState(false)
  return (
    <ButtonGroup aria-label="Fork project">
      <Button disabled={copied} onClick={() => setCopied(true)}>
        <GitFork aria-hidden="true" />
        {copied ? "Fork created" : "Fork project"}
      </Button>
      <Popover>
        <PopoverTrigger
          render={
            <Button size="icon" variant="outline" aria-label="Fork details" />
          }
        >
          <Info aria-hidden="true" />
        </PopoverTrigger>
        <PopoverContent className="w-60">
          <PopoverTitle>Personal workspace</PopoverTitle>
          <PopoverDescription>
            {copied
              ? "Your copy is ready in Personal / Studio."
              : "This demo copies the default branch into your personal workspace."}
          </PopoverDescription>
        </PopoverContent>
      </Popover>
    </ButtonGroup>
  )
}
