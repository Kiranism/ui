/**
 * @title Large toggle
 * @description Use a larger bordered toggle when more space is available.
 * @tags controls, toolbar
 */
"use client"

import { Toggle } from "@/components/ui/toggle"

export default function ToggleExample() {
  return (
    <Toggle size="lg" variant="outline">
      Show markers
    </Toggle>
  )
}
