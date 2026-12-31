"use client"

import { useState, type ComponentProps } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import {
  BookmarkIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  LayoutGridIcon,
  ListIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/components/segmented-control"
import { cn } from "@/lib/utils"
import { galleryHref, readFilters } from "@/lib/variation-filters"
import { variations } from "@/registry/__index__"
import { VariationFilterInput } from "./variation-filter-input"
import {
  categories,
  galleryOrder,
  galleryPage,
  resolveComponentSearch,
} from "./gallery-model"
import { GalleryTile } from "./gallery-tile"

const ordered = galleryOrder(variations)
const storageKey = "kiranism:saved-variations:v1"

function readSaved() {
  try {
    const names: unknown = JSON.parse(localStorage.getItem(storageKey) ?? "[]")
    if (Array.isArray(names))
      return new Set(
        variations
          .filter((item) => names.includes(item.name))
          .map((item) => item.name)
      )
  } catch {
    // Storage may be blocked or contain an older, invalid value.
  }
  return new Set<string>()
}

export function VariationGallery(
  facets: Omit<
    ComponentProps<typeof VariationFilterInput>,
    "filters" | "hasResults"
  >
) {
  const router = useRouter()
  const params = useSearchParams()
  const [saved, setSaved] = useState(readSaved)
  const [temporary, setTemporary] = useState(false)
  const filters = readFilters({
    component: params.getAll("component"),
    tag: params.getAll("tag"),
    q: params.get("q") ?? undefined,
    category: params.get("category") ?? undefined,
    saved: params.get("saved") ?? undefined,
    view: params.get("view") ?? undefined,
  })
  const example = params.get("example")
  const { page, pages, total, visible } = galleryPage(
    ordered,
    resolveComponentSearch(filters, facets.components),
    saved,
    Number(params.get("page")),
    example
  )
  const list = filters.view === "list"
  const titles = new Map(
    facets.components.map(({ value, label }) => [value, label])
  )

  function toggleSaved(name: string) {
    const next = new Set(saved)
    if (!next.delete(name)) next.add(name)
    setSaved(next)
    try {
      localStorage.setItem(storageKey, JSON.stringify([...next]))
      setTemporary(false)
    } catch {
      setTemporary(true)
    }
  }

  return (
    <>
      <VariationFilterInput
        filters={filters}
        hasResults={total > 0}
        {...facets}
      />
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-3">
        <nav
          aria-label="Variation categories"
          className="flex w-full flex-wrap items-center gap-0.5 sm:w-auto sm:gap-1"
        >
          {["All", ...Object.keys(categories)].map((label) => {
            const category = label === "All" ? undefined : label
            return (
              <Link
                key={label}
                prefetch={false}
                scroll={false}
                href={galleryHref({ ...filters, category })}
                aria-current={
                  filters.category === category ? "page" : undefined
                }
                className="rounded-full px-2.5 py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground sm:px-4 sm:text-sm"
              >
                {label}
              </Link>
            )
          })}
        </nav>
        <div className="flex w-full items-center justify-between gap-3 sm:ms-auto sm:w-auto">
          <Link
            href={galleryHref({ ...filters, saved: !filters.saved })}
            prefetch={false}
            scroll={false}
            aria-current={filters.saved ? "page" : undefined}
            className="inline-flex h-9 items-center gap-2 rounded-lg px-2.5 text-sm font-medium hover:bg-muted aria-[current=page]:bg-muted"
          >
            <BookmarkIcon
              aria-hidden
              className={cn("size-4", filters.saved && "fill-current")}
            />
            Saved{" "}
            <span className="text-xs text-muted-foreground tabular-nums">
              {saved.size}
            </span>
          </Link>
          <SegmentedControl
            aria-label="Gallery layout"
            className="h-9"
            value={list ? "list" : "grid"}
            onValueChange={(value) => {
              if (value)
                router.replace(
                  galleryHref({
                    ...filters,
                    page,
                    example: example ?? undefined,
                    view: value === "list" ? "list" : undefined,
                  }),
                  { scroll: false }
                )
            }}
          >
            <SegmentedControlItem
              value="grid"
              aria-label="Grid view"
              title="Grid view"
            >
              <LayoutGridIcon aria-hidden />
            </SegmentedControlItem>
            <SegmentedControlItem
              value="list"
              aria-label="List view"
              title="List view"
            >
              <ListIcon aria-hidden />
            </SegmentedControlItem>
          </SegmentedControl>
        </div>
      </div>
      {temporary && (
        <p role="status" className="text-sm text-muted-foreground">
          Browser storage is unavailable. Your picks will stay saved until you
          leave this page.
        </p>
      )}
      <div className="min-w-0">
        <p className="sr-only" role="status">
          {total} variations, page {page} of {pages}
        </p>
        {total === 0 ? (
          <div className="rounded-2xl border border-dashed px-4 py-16 text-center">
            <h2 className="font-medium">
              {filters.saved && saved.size === 0
                ? "No saved variations yet"
                : "No variations found"}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {filters.saved && saved.size === 0
                ? "Use the bookmark on a variation to save it in this browser."
                : "Try a different search or clear your filters."}
            </p>
            <Button
              variant="outline"
              className="mt-4"
              render={<Link href={galleryHref({ view: filters.view })} />}
            >
              Browse all variations
            </Button>
          </div>
        ) : (
          <ul
            className={cn(
              "grid min-w-0",
              list
                ? "divide-y"
                : "grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-5 sm:gap-y-9 lg:grid-cols-3"
            )}
          >
            {visible.map((item, index) => (
              <GalleryTile
                key={item.name}
                item={item}
                family={titles.get(item.component) ?? item.component}
                position={index}
                list={list}
                highlighted={item.name === example}
                saved={saved.has(item.name)}
                onSave={() => toggleSaved(item.name)}
              />
            ))}
          </ul>
        )}
      </div>
      {pages > 1 && (
        <nav
          aria-label="Variation pages"
          className="flex items-center justify-between gap-2 border-t pt-5 text-sm"
        >
          <span className="text-muted-foreground tabular-nums">
            {total} variations · Page {page} of {pages}
          </span>
          <div className="flex gap-2">
            {[
              {
                label: "Previous page",
                number: page - 1,
                Icon: ChevronLeftIcon,
              },
              { label: "Next page", number: page + 1, Icon: ChevronRightIcon },
            ].map(({ label, number, Icon }) => {
              const disabled = number < 1 || number > pages
              return (
                <Button
                  key={label}
                  size="icon-lg"
                  variant="outline"
                  disabled={disabled}
                  aria-label={label}
                  render={
                    disabled ? undefined : (
                      <Link href={galleryHref({ ...filters, page: number })} />
                    )
                  }
                >
                  <Icon aria-hidden />
                </Button>
              )
            })}
          </div>
        </nav>
      )}
    </>
  )
}
