/**
 * @title Horizontal and vertical separators
 * @description Divide panels with a horizontal line and related workspace details with a vertical line.
 * @tags layout, navigation
 */
"use client"

import { Separator } from "@/components/ui/separator"

export default function SeparatorOrientations() {
  return (
    <section className="w-full max-w-xs space-y-3 rounded-xl border p-4">
      <h3 className="text-sm font-medium">Atlas workspace</h3>
      <Separator />
      <div className="flex items-center gap-3 text-sm text-muted-foreground">
        <span>12 members</span>
        <Separator orientation="vertical" />
        <span>3 projects</span>
      </div>
    </section>
  )
}
