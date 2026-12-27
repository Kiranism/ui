/**
 * @title Empty state with actions
 * @description Offer an action and a help link when there are no saved views.
 * @tags status, dashboard
 */
"use client"

import * as React from "react"
import { BookmarkIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"

export default function EmptyWithActions() {
  const [hasView, setHasView] = React.useState(false)

  return (
    <Empty className="w-full max-w-md border">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <BookmarkIcon aria-hidden="true" />
        </EmptyMedia>
        <EmptyTitle>
          {hasView ? "Default view saved" : "No saved views"}
        </EmptyTitle>
        <EmptyDescription>
          {hasView
            ? "It will appear in your workspace filters."
            : "Save your current filters to find this view again."}
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent className="flex-row flex-wrap justify-center">
        <Button size="sm" onClick={() => setHasView(!hasView)}>
          {hasView ? "Reset example" : "Save default view"}
        </Button>
        <Button
          size="sm"
          variant="outline"
          render={<a href="https://ui.kiranism.dev/docs/components/faceted" />}
        >
          Filter documentation
        </Button>
      </EmptyContent>
    </Empty>
  )
}
