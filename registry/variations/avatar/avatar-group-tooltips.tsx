/**
 * @title Avatar group with member tooltips
 * @description Give each overlapping avatar a separate hover and focus label.
 * @tags identity, team
 */
"use client"

import {
  Avatar,
  AvatarGroup,
  AvatarGroupCount,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export default function AvatarRosterTooltips() {
  return (
    <AvatarGroup role="group" aria-label="Workspace members">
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
      <Tooltip type="label">
        <TooltipTrigger
          render={
            <Avatar
              render={<span tabIndex={0} role="img" aria-label="Jamie Chen" />}
              className="focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            />
          }
        >
          <AvatarImage
            src="https://images.unsplash.com/photo-1585917170055-e40d30c73414?auto=format&fit=crop&crop=faces&w=96&h=96&q=75"
            alt=""
          />
          <AvatarFallback>
            <span aria-hidden="true">JC</span>
          </AvatarFallback>
        </TooltipTrigger>
        <TooltipContent>Jamie Chen</TooltipContent>
      </Tooltip>
      <Tooltip type="label">
        <TooltipTrigger
          render={
            <Avatar
              render={<span tabIndex={0} role="img" aria-label="Avery Shah" />}
              className="focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            />
          }
        >
          <AvatarImage
            src="https://images.unsplash.com/photo-1638105179350-39fa9a8b03d4?auto=format&fit=crop&crop=faces&w=96&h=96&q=75"
            alt=""
          />
          <AvatarFallback>
            <span aria-hidden="true">AS</span>
          </AvatarFallback>
        </TooltipTrigger>
        <TooltipContent>Avery Shah</TooltipContent>
      </Tooltip>
      <AvatarGroupCount>
        <span aria-hidden="true">+2</span>
        <span className="sr-only">2 more members</span>
      </AvatarGroupCount>
    </AvatarGroup>
  )
}
