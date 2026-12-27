import type { Metadata } from "next"
import Link from "next/link"
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"

import { ClientPreview } from "@/components/client-preview"
import { VariationBoard } from "@/components/docs/variation-board"
import { Button } from "@/components/ui/button"
import { filterValues, galleryHref, readFilters } from "@/lib/variation-filters"
import {
  componentTitle,
  filterVariations,
  variationFacets,
  variations,
} from "@/lib/variations"

import { VariationFilterInput } from "./variation-filter-input"

export const metadata: Metadata = {
  title: "Variations",
  description:
    "Browse live UI examples by component or tag, view their source, and install the variations you need.",
}

const familiesPerPage = 3

const facets = variationFacets(variations, {})

export default async function VariationsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const params = await searchParams
  const filters = readFilters(params)
  const list = filterVariations(variations, filters)
  const requestedPage = Number(
    Array.isArray(params.page) ? params.page[0] : params.page
  )
  const requestedExample = Array.isArray(params.example)
    ? params.example[0]
    : params.example
  const families = [...Map.groupBy(list, (item) => item.component)]
  const exampleFamily = families.findIndex(([, items]) =>
    items.some(({ name }) => name === requestedExample)
  )
  const pages = Math.max(1, Math.ceil(families.length / familiesPerPage))
  const page =
    exampleFamily >= 0
      ? Math.floor(exampleFamily / familiesPerPage) + 1
      : Math.min(
          pages,
          Number.isSafeInteger(requestedPage) && requestedPage > 0
            ? requestedPage
            : 1
        )
  const visible = families.slice(
    (page - 1) * familiesPerPage,
    page * familiesPerPage
  )

  return (
    <main className="registry-container flex flex-1 flex-col gap-6 py-9 sm:py-12">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Variations
        </h1>
        <p className="text-sm text-muted-foreground">
          Try the live examples and open the variation you want to use.
        </p>
      </header>

      <ClientPreview
        fallback={
          <div
            aria-hidden="true"
            className="h-11 rounded-xl border border-input bg-background dark:bg-input/30"
          />
        }
      >
        <VariationFilterInput filters={filters} {...facets} />
      </ClientPreview>

      {visible.length === 0 ? (
        <div className="rounded-xl border border-dashed py-16 text-center">
          <p className="font-medium">No variations found</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Try a different search or remove a filter.
          </p>
        </div>
      ) : (
        <div className="grid min-w-0 gap-8">
          {visible.map(([component, items]) => (
            <section
              key={component}
              aria-labelledby={`family-${component}`}
              className="grid min-w-0 gap-3"
            >
              <div className="flex min-w-0 items-baseline justify-between gap-3">
                <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <h2
                    id={`family-${component}`}
                    className="text-xl font-semibold tracking-tight"
                  >
                    {componentTitle(component)}
                  </h2>
                  <span className="text-xs text-muted-foreground tabular-nums">
                    {items.length}{" "}
                    {items.length === 1 ? "variation" : "variations"}
                  </span>
                </div>
                {!filterValues(filters.component).length && (
                  <Link
                    href={galleryHref({ ...filters, component })}
                    className="shrink-0 text-sm text-muted-foreground hover:text-foreground hover:underline"
                  >
                    Browse {componentTitle(component)}
                  </Link>
                )}
              </div>
              <VariationBoard items={items} highlighted={requestedExample} />
            </section>
          ))}
          {pages > 1 && (
            <nav
              aria-label="Variation pages"
              className="flex items-center justify-between gap-2 border-t pt-3"
            >
              <span className="text-sm text-muted-foreground tabular-nums">
                Page {page} of {pages}
              </span>
              <div className="flex items-center gap-1.5">
                {[
                  {
                    label: "Previous page",
                    number: page - 1,
                    Icon: ChevronLeftIcon,
                  },
                  {
                    label: "Next page",
                    number: page + 1,
                    Icon: ChevronRightIcon,
                  },
                ].map(({ label, number, Icon }) => {
                  const disabled = number < 1 || number > pages
                  return (
                    <Button
                      key={label}
                      size="icon-sm"
                      variant="outline"
                      disabled={disabled}
                      aria-label={label}
                      render={
                        disabled ? undefined : (
                          <Link
                            href={galleryHref({ ...filters, page: number })}
                          />
                        )
                      }
                    >
                      <Icon aria-hidden="true" />
                    </Button>
                  )
                })}
              </div>
            </nav>
          )}
        </div>
      )}
    </main>
  )
}
