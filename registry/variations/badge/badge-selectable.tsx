/**
 * @title Selectable badge
 * @description Select or clear a badge with a real checkbox and a visible focus ring.
 * @tags status, filters
 */
"use client"

import { CheckIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"

export default function SelectableBadge() {
  return (
    <Badge
      render={<label />}
      className="relative cursor-pointer has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-offset-1 has-focus-visible:ring-offset-background has-data-unchecked:bg-muted has-data-unchecked:text-muted-foreground"
    >
      <Checkbox defaultChecked className="peer sr-only" />
      <CheckIcon
        aria-hidden="true"
        className="hidden peer-data-checked:block"
      />
      Priority
    </Badge>
  )
}
