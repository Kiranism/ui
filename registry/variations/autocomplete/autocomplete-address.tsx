/**
 * @title Address lookup
 * @description Street suggestions from a provider function you swap for Mapbox, Google or your own API.
 * @tags form, async, address
 */
"use client"

import { useAsyncOptions } from "@ui-sdk/react/async-options"
import { MapPinIcon } from "lucide-react"

import { InputGroupAddon } from "@/registry/components/input-group-control"
import { Spinner } from "@/components/ui/spinner"
import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteItemIcon,
  AutocompleteLabel,
  AutocompleteList,
  AutocompleteStatus,
} from "@/registry/components/autocomplete"

type Provider = (
  query: string,
  options: { signal: AbortSignal }
) => Promise<string[]>

const sample = [
  "120 Market Street, San Francisco, CA 94105",
  "121 Mission Street, San Francisco, CA 94105",
  "1200 Main Street, Austin, TX 78701",
  "12 Maple Avenue, Portland, OR 97205",
  "125 Madison Avenue, New York, NY 10016",
  "1250 Marine Drive, Seattle, WA 98101",
]

// A demo provider. Replace it with a call to your geocoding service.
const demoProvider: Provider = (query, { signal }) =>
  new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      const needle = query.trim().toLowerCase()
      resolve(
        needle.length < 2
          ? []
          : sample.filter((line) => line.toLowerCase().includes(needle))
      )
    }, 350)
    signal.addEventListener("abort", () => {
      clearTimeout(timer)
      reject(new DOMException("Aborted", "AbortError"))
    })
  })

export default function AutocompleteAddress({
  provider = demoProvider,
}: {
  provider?: Provider
}) {
  const results = useAsyncOptions(provider, { debounce: 250 })

  return (
    <Autocomplete
      items={results.items}
      filter={false}
      status={results.status}
      name="address"
      onValueChange={(value) => results.setQuery(value)}
    >
      <div className="flex w-full max-w-sm flex-col gap-2">
        <AutocompleteLabel>Billing address</AutocompleteLabel>
        <AutocompleteInput
          autoComplete="street-address"
          placeholder="Try “12 ma”"
          showClear
          clearLabel="Clear address"
        >
          <InputGroupAddon>
            <MapPinIcon aria-hidden="true" />
          </InputGroupAddon>
        </AutocompleteInput>
      </div>
      <AutocompleteContent>
        <AutocompleteStatus className="border-none empty:hidden">
          {(state) =>
            state.loading ? (
              <>
                <Spinner className="size-3" />
                Looking up addresses
              </>
            ) : null
          }
        </AutocompleteStatus>
        <AutocompleteEmpty>
          {(state) =>
            state.empty && !state.loading && state.query.trim().length >= 2
              ? "No address found. You can keep what you typed."
              : null
          }
        </AutocompleteEmpty>
        <AutocompleteList>
          {(state) =>
            (state.items as string[]).map((line) => {
              const [street, ...rest] = line.split(", ")
              return (
                <AutocompleteItem key={line} value={line}>
                  <AutocompleteItemIcon>
                    <MapPinIcon />
                  </AutocompleteItemIcon>
                  <span className="flex min-w-0 flex-col">
                    <span className="truncate">{street}</span>
                    <span className="truncate text-xs text-muted-foreground in-data-highlighted:text-accent-foreground/70">
                      {rest.join(", ")}
                    </span>
                  </span>
                </AutocompleteItem>
              )
            })
          }
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  )
}
