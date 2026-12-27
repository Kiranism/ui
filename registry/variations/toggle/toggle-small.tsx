/**
 * @title Small toggle
 * @description Use a compact bordered toggle in a dense toolbar.
 * @tags controls, toolbar
 */
"use client"

import { Toggle } from "@/components/ui/toggle"

export default function ToggleExample() {
  return (
    <Toggle size="sm" variant="outline">
      Wrap text
    </Toggle>
  )
}
