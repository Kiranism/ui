/**
 * @title Collapsible details
 * @description Hide secondary details behind a button and reveal them on demand.
 * @tags disclosure, settings
 */
"use client"

import { ChevronDownIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

export default function CollapsibleDetails() {
  return (
    <Collapsible className="w-full max-w-xs">
      <CollapsibleTrigger
        render={<Button size="sm" variant="outline" className="group" />}
      >
        Backup schedule
        <ChevronDownIcon
          aria-hidden="true"
          className="group-aria-expanded:rotate-180 motion-safe:transition-transform"
        />
      </CollapsibleTrigger>
      <CollapsibleContent className="pt-3 text-sm text-muted-foreground">
        <p>Incremental backups run every evening.</p>
        <p>A full backup runs on Sunday at 02:00 UTC.</p>
      </CollapsibleContent>
    </Collapsible>
  )
}
