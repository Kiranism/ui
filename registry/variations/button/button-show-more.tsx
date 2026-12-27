/**
 * @title Show more and less button
 * @description Use a button to reveal and hide additional content.
 * @tags controls, disclosure
 */
"use client"

import { Button } from "@/components/ui/button"

import { ChevronDownIcon } from "lucide-react"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

export default function ShowMoreButton() {
  return (
    <Collapsible className="group w-full max-w-xs">
      <CollapsibleTrigger
        render={<Button variant="ghost" className="group/trigger" />}
      >
        <span className="group-aria-expanded/trigger:hidden">Show more</span>
        <span className="hidden group-aria-expanded/trigger:inline">
          Show less
        </span>
        <ChevronDownIcon
          aria-hidden="true"
          className="group-aria-expanded/trigger:rotate-180 motion-safe:transition-transform"
        />
      </CollapsibleTrigger>
      <CollapsibleContent className="pt-2 text-sm text-muted-foreground">
        Changes apply to this workspace and all of its reports.
      </CollapsibleContent>
    </Collapsible>
  )
}
