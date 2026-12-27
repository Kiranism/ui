/**
 * @title Limited results
 * @description Shows the first eight of a long list and says how many more match.
 * @tags search, performance
 */
"use client"

import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteItemText,
  AutocompleteLabel,
  AutocompleteList,
} from "@/registry/components/autocomplete"

const LIMIT = 8

const kinds = ["Desk", "Chair", "Lamp", "Shelf", "Cabinet", "Stool"]
const finishes = ["Oak", "Walnut", "Ash", "Steel", "Linen", "Cork"]
const sizes = ["Mini", "Standard", "Wide", "Tall"]
const products = kinds.flatMap((kind) =>
  finishes.flatMap((finish) => sizes.map((size) => `${finish} ${kind} ${size}`))
)

export default function AutocompleteLimited() {
  return (
    <Autocomplete items={products} filter="contains">
      <div className="flex w-full max-w-xs flex-col gap-2">
        <AutocompleteLabel>Product</AutocompleteLabel>
        <AutocompleteInput
          placeholder={`Search ${products.length} products`}
          showClear
          clearLabel="Clear product"
        />
      </div>
      <AutocompleteContent>
        <AutocompleteEmpty>No product found</AutocompleteEmpty>
        <AutocompleteList>
          {(state) => {
            const items = state.items as string[]
            return (
              <>
                {items.slice(0, LIMIT).map((product) => (
                  <AutocompleteItem key={product} value={product}>
                    <AutocompleteItemText />
                  </AutocompleteItem>
                ))}
                {items.length > LIMIT && (
                  <div
                    role="presentation"
                    className="px-2 pt-2 pb-1 text-xs text-muted-foreground"
                  >
                    {items.length - LIMIT} more match. Keep typing to narrow
                    them down.
                  </div>
                )}
              </>
            )
          }}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  )
}
