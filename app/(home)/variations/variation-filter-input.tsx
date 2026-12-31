"use client"

import {
  useEffect,
  useOptimistic,
  useRef,
  useState,
  useTransition,
} from "react"
import { useShortcut } from "@ui-sdk/react/shortcuts"
import { useRouter } from "next/navigation"
import { ComboboxChipRemove, ComboboxList } from "@ui-sdk/react/combobox"
import { ComponentIcon, SearchIcon, TagIcon, XIcon } from "lucide-react"

import { beginSearch, reportSearch, usage } from "@/lib/usage"
import { Button } from "@/components/ui/button"
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxItem,
  ComboboxLabel,
  useComboboxAnchor,
} from "@/components/ui/combobox"
import {
  filterValues,
  galleryHref,
  type VariationFilters,
} from "@/lib/variation-filters"

import { componentNames, searchKey } from "./gallery-model"

type Facet = { value: string; label: string; count: number }
type Selection = { values: string[]; query: string }

const componentPrefix = "component:"
const tagPrefix = "tag:"

function rankSuggestion(
  item: { label: string; keywords?: string[] },
  query: string
) {
  const key = searchKey(query)
  const names = item.keywords ?? [searchKey(item.label)]
  if (names.includes(key)) return 3
  if (names.some((name) => name.startsWith(key))) return 2
  return names.some((name) => name.includes(key)) ? 1 : 0
}

export function VariationFilterInput({
  filters,
  hasResults,
  components,
  tags,
}: {
  filters: VariationFilters
  hasResults: boolean
  components: Facet[]
  tags: Facet[]
}) {
  const [open, setOpen] = useState(false)
  const groups = [
    {
      type: "group" as const,
      label: "Components",
      items: components.map((item) => ({
        ...item,
        value: componentPrefix + item.value,
        keywords: componentNames(item),
      })),
    },
    {
      type: "group" as const,
      label: "Tags",
      items: tags.map((item) => ({ ...item, value: tagPrefix + item.value })),
    },
  ]
  const anchor = useComboboxAnchor()
  const router = useRouter()
  const input = useRef<HTMLInputElement>(null)
  useShortcut("/", () => input.current?.focus(), {
    description: "Search variations",
  })
  const [pending, startTransition] = useTransition()
  const revision = useRef(0)
  const [selection, setSelection] = useOptimistic<Selection>({
    values: [
      ...filterValues(filters.component).map(
        (value) => componentPrefix + value
      ),
      ...filterValues(filters.tag).map((value) => tagPrefix + value),
    ],
    query: filters.q ?? "",
  })
  const labels = new Map(
    components.map(({ value, label }) => [componentPrefix + value, label])
  )
  const labelFor = (value: string) =>
    labels.get(value) ?? value.slice(value.indexOf(":") + 1)

  useEffect(
    () => () => {
      revision.current += 1
    },
    []
  )

  // Wait for the latest navigation to commit before using the gallery
  // result count. An empty suggestion list does not mean the gallery is empty.
  useEffect(() => {
    if (!pending && filters.q) reportSearch("gallery", hasResults)
  }, [pending, filters.q, hasResults])

  function update(next: Selection, delay = 0) {
    beginSearch("gallery", delay ? next.query : "")
    const request = ++revision.current
    const href = galleryHref({
      ...filters,
      component: unprefix(next.values, componentPrefix),
      tag: unprefix(next.values, tagPrefix),
      q: next.query,
    })
    startTransition(async () => {
      setSelection(next)
      if (delay) await new Promise((resolve) => setTimeout(resolve, delay))
      if (request !== revision.current) return
      if (!delay) usage("variation_filter")
      else if (next.query.trim()) usage("variation_search")
      router.replace(href, { scroll: false })
    })
  }

  return (
    <Combobox
      multiple
      keepQuery
      autoHighlight
      open={open}
      onOpenChange={setOpen}
      items={groups}
      filter={rankSuggestion}
      itemToLabel={labelFor}
      value={selection.values}
      query={selection.query}
      onValueChange={(values, details) => {
        if (details.reason === "item-press") setOpen(false)
        update({
          values,
          query: details.reason === "item-press" ? "" : selection.query,
        })
      }}
      onQueryChange={(query, details) => {
        if (details.reason === "input-change" && !details.composing) {
          update({ ...selection, query }, 250)
        }
      }}
    >
      <ComboboxChips
        ref={anchor}
        className="mx-auto min-h-12 w-full max-w-lg min-w-0 gap-1.5 rounded-3xl bg-background ps-4 pe-4 shadow-[0_1px_3px_#00000008,0_5px_16px_-5px_#00000018] has-data-[slot=combobox-chip]:ps-4 has-data-[slot=combobox-chip]:pe-3"
      >
        <SearchIcon
          aria-hidden="true"
          className="me-1 size-4 shrink-0 text-muted-foreground"
        />
        {selection.values.map((value) => (
          <ComboboxChip
            key={value}
            value={value}
            showRemove={false}
            className="h-7 max-w-full gap-1.5 rounded-md ps-2"
          >
            {value.startsWith(componentPrefix) ? (
              <ComponentIcon
                aria-hidden
                className="size-3.5 text-muted-foreground"
              />
            ) : (
              <TagIcon aria-hidden className="size-3.5 text-muted-foreground" />
            )}
            <span className="truncate">{labelFor(value)}</span>
            <ComboboxChipRemove
              render={<Button variant="ghost" size="icon-xs" />}
              aria-label={`Remove ${labelFor(value)} ${value.startsWith(componentPrefix) ? "component" : "tag"} filter`}
              className="size-6 shrink-0 text-muted-foreground"
            >
              <XIcon aria-hidden="true" />
            </ComboboxChipRemove>
          </ComboboxChip>
        ))}
        <ComboboxChipsInput
          ref={input}
          aria-keyshortcuts="/"
          aria-label="Search variations"
          placeholder={
            selection.values.length
              ? "Add a filter or search…"
              : "Search components, variations or tags…"
          }
          className="min-h-8 min-w-24 text-base placeholder:text-muted-foreground sm:text-sm"
        />
        {selection.query ? (
          <Button
            size="icon-sm"
            variant="ghost"
            aria-label="Clear search"
            onClick={() => {
              update({ ...selection, query: "" })
              input.current?.focus()
            }}
          >
            <XIcon aria-hidden />
          </Button>
        ) : (
          <kbd
            aria-hidden="true"
            className="hidden rounded border bg-muted/50 px-1.5 py-0.5 font-mono text-xs text-muted-foreground sm:block"
          >
            /
          </kbd>
        )}
      </ComboboxChips>
      <ComboboxContent anchor={anchor}>
        <ComboboxEmpty>
          No matching filters. Search results appear below.
        </ComboboxEmpty>
        <ComboboxList
          aria-label="Components and tags"
          className="max-h-[min(18rem,45dvh,var(--available-height,45dvh))] touch-pan-y space-y-3 overflow-y-auto overscroll-contain p-3 data-empty:p-0"
        >
          {({ items }) =>
            (items as typeof groups).map((group) => (
              <ComboboxGroup key={group.label} className="flex flex-wrap gap-2">
                <ComboboxLabel className="w-full px-1 py-0.5">
                  {group.label}
                </ComboboxLabel>
                {group.items.map(({ value, label, count }) => (
                  <ComboboxItem
                    key={value}
                    value={value}
                    label={label}
                    className="min-h-9 w-auto cursor-pointer rounded-full border px-3 data-highlighted:border-foreground/50 data-[selected]:bg-muted data-[selected]:pr-8"
                  >
                    {label}
                    {value.startsWith(componentPrefix) && (
                      <span
                        aria-hidden
                        className="text-xs text-muted-foreground tabular-nums"
                      >
                        {count}
                      </span>
                    )}
                  </ComboboxItem>
                ))}
              </ComboboxGroup>
            ))
          }
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

function unprefix(values: string[], prefix: string) {
  return values
    .filter((value) => value.startsWith(prefix))
    .map((value) => value.slice(prefix.length))
}
