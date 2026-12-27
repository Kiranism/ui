/**
 * @title Small icon button
 * @description Use a compact icon-only action in a dense row.
 * @tags controls, layout
 */
"use client"

import { Button } from "@/components/ui/button"

import { PlusIcon } from "lucide-react"

export default function AddIconButton() {
  return (
    <Button size="icon-sm" aria-label="Add item">
      <PlusIcon aria-hidden="true" />
    </Button>
  )
}
