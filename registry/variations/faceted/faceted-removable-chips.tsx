/**
 * @title Removable filter chips
 * @description Pick multiple regions and remove individual chips without reopening the filter.
 * @tags filter, chips, multiple
 */
"use client"
import * as React from "react"
import { PlusIcon, XIcon } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Faceted,
  FacetedContent,
  FacetedEmpty,
  FacetedInput,
  FacetedItem,
  FacetedList,
  FacetedTrigger,
} from "@/registry/components/faceted"

const regions = [
  "Americas",
  "Europe",
  "Asia Pacific",
  "Middle East",
  "Africa",
].map((label) => ({ label, value: label }))
export default function FacetedRemovableChips() {
  const [selected, setSelected] = React.useState(["Europe", "Americas"])
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Faceted
        multiple
        items={regions}
        value={selected}
        onValueChange={(next) => setSelected(next ?? [])}
      >
        <FacetedTrigger
          className={buttonVariants({ variant: "outline", size: "sm" })}
        >
          <PlusIcon aria-hidden /> Region
        </FacetedTrigger>
        <FacetedContent>
          <FacetedInput placeholder="Find region" aria-label="Search regions" />
          <FacetedList>
            <FacetedEmpty>No matching regions</FacetedEmpty>
            {regions.map(({ value }) => (
              <FacetedItem key={value} value={value}>
                {value}
              </FacetedItem>
            ))}
          </FacetedList>
        </FacetedContent>
      </Faceted>
      {selected.map((region) => (
        <Button
          key={region}
          size="sm"
          variant="secondary"
          aria-label={"Remove " + region}
          onClick={() =>
            setSelected(selected.filter((item) => item !== region))
          }
        >
          {region}
          <XIcon aria-hidden />
        </Button>
      ))}
      {selected.length > 0 && (
        <Button size="sm" variant="ghost" onClick={() => setSelected([])}>
          Reset regions
        </Button>
      )}
    </div>
  )
}
