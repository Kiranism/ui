/**
 * @title Icon button
 * @description Use a named icon button for a compact action.
 * @tags controls, layout
 */
"use client"

import { Button } from "@/components/ui/button"

import { PlusIcon } from "lucide-react"

export default function AddIconButton() {
  return (
    <Button size="icon" aria-label="Add item">
      <PlusIcon aria-hidden="true" />
    </Button>
  )
}
