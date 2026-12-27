/**
 * @title Basic tooltip
 * @description Show a short hint when a labeled control receives hover or keyboard focus.
 * @tags help, feedback
 */
"use client"

import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export default function TooltipExample() {
  return (
    <Tooltip delay={350}>
      <TooltipTrigger render={<Button variant="outline" />}>
        Refresh schedule
      </TooltipTrigger>
      <TooltipContent>Reload the latest schedule</TooltipContent>
    </Tooltip>
  )
}
