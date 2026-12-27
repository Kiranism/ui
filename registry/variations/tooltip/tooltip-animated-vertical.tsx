/**
 * @title Animated tooltip on a vertical button group
 * @description Move one side tooltip along a vertical control group and update its hint.
 * @tags help, layout
 */
"use client"

import * as React from "react"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  createTooltipController,
} from "@ui-sdk/react/tooltip"

import { ClipboardListIcon, LayersIcon, Settings2Icon } from "lucide-react"

import { Toggle, ToggleGroup } from "@ui-sdk/react/toggle"
import { buttonVariants } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"

const views = [
  { label: "Activity", hint: "View recent activity", icon: ClipboardListIcon },
  { label: "Projects", hint: "View active projects", icon: LayersIcon },
  { label: "Settings", hint: "Manage this workspace", icon: Settings2Icon },
]

export default function AnimatedVerticalTooltip() {
  const [controller] = React.useState(() => createTooltipController<string>())
  const [current, setCurrent] = React.useState("Activity")

  return (
    <div className="flex items-start gap-4">
      <ToggleGroup
        orientation="vertical"
        aria-label="Workspace views"
        deselectable={false}
        value={[current]}
        onValueChange={([label]) => setCurrent(label)}
        render={<ButtonGroup orientation="vertical" />}
      >
        {views.map((view) => (
          <TooltipTrigger
            key={view.label}
            controller={controller}
            payload={view.hint}
            render={
              <Toggle
                className={buttonVariants({ size: "icon", variant: "outline" })}
                aria-label={view.label}
                value={view.label}
              />
            }
          >
            <view.icon aria-hidden="true" />
          </TooltipTrigger>
        ))}
      </ToggleGroup>
      <Tooltip controller={controller}>
        <TooltipContent<string>
          side="right"
          sideOffset={6}
          className="z-10 w-max rounded-md bg-foreground px-2.5 py-1.5 text-xs text-background data-ending-style:opacity-0 data-starting-style:opacity-0 motion-safe:transition-[left,top,opacity] motion-safe:duration-150"
        >
          {(state) => state.payload}
        </TooltipContent>
      </Tooltip>
      <p role="status" className="sr-only">
        {current} selected
      </p>
    </div>
  )
}
