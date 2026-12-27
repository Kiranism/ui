/**
 * @title Large icon button
 * @description Use a larger square target for an icon-only action.
 * @tags controls, layout
 */
"use client"

import { Button } from "@/components/ui/button"

import { PlusIcon } from "lucide-react"

export default function AddIconButton() {
  return (
    <Button size="icon-lg" aria-label="Add item">
      <PlusIcon aria-hidden="true" />
    </Button>
  )
}
