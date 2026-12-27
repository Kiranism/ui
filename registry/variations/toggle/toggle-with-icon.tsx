/**
 * @title Icon toggle
 * @description Use a named icon to toggle bold formatting.
 * @tags controls, toolbar
 */
"use client"

import { BoldIcon } from "lucide-react"
import { Toggle } from "@/components/ui/toggle"

export default function ToggleExample() {
  return (
    <Toggle variant="outline" aria-label="Bold">
      <BoldIcon aria-hidden="true" />
    </Toggle>
  )
}
