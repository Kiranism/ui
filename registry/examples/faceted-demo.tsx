"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

import {
  Faceted,
  FacetedBadgeList,
  FacetedContent,
  FacetedEmpty,
  FacetedGroup,
  FacetedInput,
  FacetedItem,
  FacetedItemIndicator,
  FacetedList,
  FacetedTrigger,
  FacetedValue,
} from "@/registry/components/faceted"

const statuses = [
  { label: "Backlog", value: "backlog", count: 12 },
  { label: "In progress", value: "in-progress", count: 5 },
  { label: "Done", value: "done", count: 31 },
  { label: "Canceled", value: "canceled", count: 3 },
]

export default function FacetedDemo() {
  const [value, setValue] = React.useState<string[]>(["in-progress"])

  return (
    <Faceted
      multiple
      items={statuses}
      value={value}
      onValueChange={(next) => setValue(next ?? [])}
    >
      <FacetedTrigger
        className={cn(buttonVariants({ variant: "outline" }), "border-dashed")}
      >
        <FacetedValue placeholder="Status">
          {(selected) => (
            <FacetedBadgeList>{selected.length} selected</FacetedBadgeList>
          )}
        </FacetedValue>
      </FacetedTrigger>
      <FacetedContent>
        <FacetedInput placeholder="Filter statuses" />
        <FacetedList>
          <FacetedEmpty>No status found.</FacetedEmpty>
          <FacetedGroup>
            {statuses.map((status) => (
              <FacetedItem key={status.value} value={status.value}>
                {status.label}
                <FacetedItemIndicator>{status.count}</FacetedItemIndicator>
              </FacetedItem>
            ))}
          </FacetedGroup>
        </FacetedList>
      </FacetedContent>
    </Faceted>
  )
}
