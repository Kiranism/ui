/**
 * @title Destructive outline button
 * @description Use an outline and destructive text for an action that removes data.
 * @tags controls, layout
 */
"use client"

import { Button } from "@/components/ui/button"

export default function ButtonExample() {
  return (
    <Button
      variant="outline"
      className="border-destructive/50 text-destructive hover:bg-destructive/10 hover:text-destructive focus-visible:ring-destructive/25"
    >
      Delete draft
    </Button>
  )
}
