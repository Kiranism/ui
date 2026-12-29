import { registryItems } from "@/lib/registry"
import {
  filterVariations,
  type VariationFilters,
} from "@/lib/variation-filters"
import { variations, type Variation } from "@/registry/__index__"

export {
  filterVariations,
  galleryHref,
  readFilters,
  type VariationFilters,
} from "@/lib/variation-filters"

type Facet = { value: string; label: string; count: number }

/**
 * The choices for each filter, counted against the other filter, so a count
 * is what you get by picking it.
 */
export function variationFacets(
  list: readonly Variation[],
  filters: VariationFilters
) {
  const components = countBy(
    filterVariations(list, { tag: filters.tag }),
    (item) => [item.component]
  )
    .map(({ value, count }) => ({ value, label: componentTitle(value), count }))
    .sort((a, b) => a.label.localeCompare(b.label))

  const tags = countBy(
    filterVariations(list, { component: filters.component }),
    (item) => item.tags
  )
    .map(({ value, count }) => ({ value, label: value, count }))
    .sort((a, b) => a.label.localeCompare(b.label))

  return { components, tags }
}

function countBy(
  list: readonly Variation[],
  keys: (item: Variation) => string[]
): Omit<Facet, "label">[] {
  const counts = new Map<string, number>()
  for (const item of list) {
    for (const key of keys(item)) counts.set(key, (counts.get(key) ?? 0) + 1)
  }
  return [...counts].map(([value, count]) => ({ value, count }))
}

/** A component's display name, from its registry item, like "Swipe list". */
export function componentTitle(component: string) {
  return (
    registryItems.find((item) => item.name === component)?.title ??
    component
      .replaceAll("-", " ")
      .replace(/^\w/, (initial) => initial.toUpperCase())
  )
}

/** Where a variation lives in the docs. */
export function variationHref(item: Variation) {
  return `/docs/components/${item.component}#${item.name}`
}

export { variations }
