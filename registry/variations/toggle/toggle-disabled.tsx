/**
 * @title Disabled toggle
 * @description Explain visually that a view option is unavailable.
 * @tags controls, toolbar
 */
"use client"

import { Toggle } from "@/components/ui/toggle"

export default function ToggleExample() {
  return (
    <Toggle disabled variant="outline">
      Pin columns
    </Toggle>
  )
}
