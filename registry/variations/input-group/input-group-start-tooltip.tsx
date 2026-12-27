/**
 * @title Input group with a start tooltip
 * @description Open username help from a tooltip before the input.
 * @tags form, controls
 */
"use client"

import { AtSign } from "lucide-react"
import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
} from "@/registry/components/input-group-control"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip"

export default function PublicUsername() {
  return (
    <InputGroup>
      <InputGroupInput
        aria-label="Public username"
        autoComplete="username"
        placeholder="your-handle"
      />
      <InputGroupAddon align="inline-start">
        <Tooltip>
          <TooltipTrigger
            render={
              <Button
                size="icon-xs"
                aria-label="About usernames"
                variant="ghost"
              />
            }
          >
            <AtSign aria-hidden="true" />
          </TooltipTrigger>
          <TooltipContent side="top">
            Teammates can mention you with this handle.
          </TooltipContent>
        </Tooltip>
      </InputGroupAddon>
    </InputGroup>
  )
}
