/**
 * @title Async suggestions
 * @description Waits for typing to pause, cancels stale requests and says how many came back.
 * @tags search, async
 */
"use client"

import { useAsyncOptions } from "@ui-sdk/react/async-options"

import { Spinner } from "@/components/ui/spinner"
import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteItemText,
  AutocompleteLabel,
  AutocompleteList,
  AutocompleteStatus,
} from "@/registry/components/autocomplete"

const customers = [
  "Ava Patel",
  "Benjamin Lee",
  "Camila Torres",
  "Daniel Okafor",
  "Elena Rossi",
  "Farah Haddad",
  "Gabriel Silva",
  "Hana Sato",
  "Isaac Cohen",
  "Julia Novak",
  "Kenji Watanabe",
  "Lucia Fernandez",
  "Mia Garcia",
  "Noah Kim",
  "Olivia Brown",
]

// Swap this for your API: fetch(`/api/customers?q=${query}`, { signal }).
function searchCustomers(query: string, { signal }: { signal: AbortSignal }) {
  return new Promise<string[]>((resolve, reject) => {
    const timer = setTimeout(() => {
      const needle = query.trim().toLowerCase()
      resolve(customers.filter((name) => name.toLowerCase().includes(needle)))
    }, 400)
    signal.addEventListener("abort", () => {
      clearTimeout(timer)
      reject(new DOMException("Aborted", "AbortError"))
    })
  })
}

export default function AutocompleteAsync() {
  const results = useAsyncOptions(searchCustomers, { debounce: 200 })

  return (
    <Autocomplete
      items={results.items}
      filter={false}
      status={results.status}
      onValueChange={(value) => results.setQuery(value)}
    >
      <div className="flex w-full max-w-xs flex-col gap-2">
        <AutocompleteLabel>Customer</AutocompleteLabel>
        <AutocompleteInput placeholder="Start typing a name" showClear />
      </div>
      <AutocompleteContent>
        <AutocompleteStatus>
          {(state) =>
            state.loading ? (
              <>
                <Spinner className="size-3" />
                Searching
              </>
            ) : state.count ? (
              `${state.count} ${state.count === 1 ? "customer" : "customers"}`
            ) : null
          }
        </AutocompleteStatus>
        <AutocompleteEmpty>
          {(state) =>
            state.empty && !state.loading && state.query
              ? `No customer matches “${state.query}”`
              : null
          }
        </AutocompleteEmpty>
        <AutocompleteList>
          {(state) =>
            (state.items as string[]).map((name) => (
              <AutocompleteItem key={name} value={name}>
                <AutocompleteItemText />
              </AutocompleteItem>
            ))
          }
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  )
}
