/**
 * @title Avatar with a tooltip
 * @description Reveal the member's name on hover or keyboard focus.
 * @tags identity, help
 */
"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export default function NamedAvatarTooltip() {
  return (
    <div>
      <Tooltip type="label">
        <TooltipTrigger
          render={
            <Avatar
              render={
                <span tabIndex={0} role="img" aria-label="Riley Morgan" />
              }
              className="focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            />
          }
        >
          <AvatarImage
            src="https://images.unsplash.com/photo-1642243947382-524cecf14085?auto=format&fit=crop&crop=faces&w=96&h=96&q=75"
            alt=""
          />
          <AvatarFallback>
            <span aria-hidden="true">RM</span>
          </AvatarFallback>
        </TooltipTrigger>
        <TooltipContent>Riley Morgan</TooltipContent>
      </Tooltip>
    </div>
  )
}
