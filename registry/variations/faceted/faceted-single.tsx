/**
 * @title Single priority filter
 * @description Choose a priority in a searchable popup and clear it to include all priorities.
 * @tags filter, search, single
 */
"use client"
import { buttonVariants } from "@/components/ui/button"
import {
  Faceted,
  FacetedClear,
  FacetedContent,
  FacetedEmpty,
  FacetedInput,
  FacetedItem,
  FacetedList,
  FacetedTrigger,
  FacetedValue,
} from "@/registry/components/faceted"

const priorities = ["Urgent", "High", "Normal", "Low"].map((label) => ({
  label,
  value: label.toLowerCase(),
}))
export default function FacetedSingle() {
  return (
    <Faceted items={priorities} defaultValue="high">
      <FacetedTrigger
        aria-label="Filter by priority"
        className={buttonVariants({ variant: "outline" })}
      >
        Priority <FacetedValue placeholder="All" />
      </FacetedTrigger>
      <FacetedContent>
        <FacetedInput
          placeholder="Find priority"
          aria-label="Search priorities"
        />
        <FacetedList>
          <FacetedEmpty>No matching priority</FacetedEmpty>
          {priorities.map(({ label, value }) => (
            <FacetedItem key={value} value={value}>
              {label}
            </FacetedItem>
          ))}
        </FacetedList>
        <FacetedClear>Clear priority</FacetedClear>
      </FacetedContent>
    </Faceted>
  )
}
