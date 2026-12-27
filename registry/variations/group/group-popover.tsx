/**
 * @title Group with a popover
 * @description Open fork details from a joined secondary button.
 * @tags form, controls
 */
"use client"

import { ChevronDownIcon, GitForkIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupSeparator } from "@/components/ui/button-group"
import {
  Popover,
  PopoverDescription,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"

export default function Particle() {
  return (
    <ButtonGroup aria-label="Repository actions">
      <Button variant="outline">
        <GitForkIcon aria-hidden="true" />
        Fork
        <Badge variant="secondary">48</Badge>
      </Button>
      <ButtonGroupSeparator />
      <Popover>
        <PopoverTrigger
          render={
            <Button
              aria-label="Show existing forks"
              size="icon"
              variant="outline"
            />
          }
        >
          <ChevronDownIcon aria-hidden="true" />
        </PopoverTrigger>
        <PopoverContent align="end" className="w-64">
          <PopoverTitle className="text-base">Existing forks</PopoverTitle>
          <PopoverDescription>
            You don&apos;t have any forks of this repository.
          </PopoverDescription>
        </PopoverContent>
      </Popover>
    </ButtonGroup>
  )
}
