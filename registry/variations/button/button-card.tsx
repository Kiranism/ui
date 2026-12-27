/**
 * @title Card-style action button
 * @description Give one button a heading, description, and directional affordance.
 * @tags controls, navigation
 */
"use client"

import { Button } from "@/components/ui/button"

import { ChevronRightIcon } from "lucide-react"

export default function ActionCardButton() {
  return (
    <Button
      variant="outline"
      className="h-auto max-w-full gap-4 px-4 py-3 text-start whitespace-normal"
      render={<a href="/variations" />}
    >
      <span className="grid gap-0.5">
        <span className="font-semibold">Explore variations</span>
        <span className="text-xs font-normal text-muted-foreground">
          Find a UI pattern for your dashboard.
        </span>
      </span>
      <ChevronRightIcon
        aria-hidden="true"
        className="group-hover/button:translate-x-0.5 motion-safe:transition-transform rtl:rotate-180"
      />
    </Button>
  )
}
