import type { Variation } from "@/registry/__index__"

type Param = string | string[] | undefined

export type VariationFilters = {
  component?: Param
  tag?: Param
  q?: string
  category?: string
  saved?: boolean
  view?: "list"
}

export function filterValues(value: Param) {
  return Array.isArray(value) ? value : value ? [value] : []
}

/** Reads single or repeated filters from the gallery URL. */
export function readFilters(params: Record<string, Param>): VariationFilters {
  const readValues = (param: Param) => [
    ...new Set(
      filterValues(param)
        .map((value) => value.trim())
        .filter(Boolean)
    ),
  ]
  const q = filterValues(params.q)[0]
  return {
    component: readValues(params.component),
    tag: readValues(params.tag),
    q: q?.trim() ? q : undefined,
    category: filterValues(params.category)[0] || undefined,
    saved: params.saved === "1",
    view: params.view === "list" ? "list" : undefined,
  }
}

export function galleryHref({
  component,
  tag,
  q,
  category,
  saved,
  view,
  example,
  page,
}: VariationFilters & { example?: string; page?: number }) {
  const params = new URLSearchParams()
  for (const value of filterValues(component)) params.append("component", value)
  for (const value of filterValues(tag)) params.append("tag", value)
  if (q?.trim()) params.set("q", q)
  if (category) params.set("category", category)
  if (saved) params.set("saved", "1")
  if (view) params.set("view", view)
  if (example) params.set("example", example)
  if (page && page > 1) params.set("page", String(page))
  const query = params.toString()
  return query ? `/variations?${query}` : "/variations"
}

/** The variations that match both filters. */
export function filterVariations(
  list: readonly Variation[],
  { component, tag, q }: VariationFilters
) {
  const terms = q?.toLowerCase().split(/\s+/).filter(Boolean) ?? []
  const components = filterValues(component)
  const tags = filterValues(tag)
  return list.filter(
    (item) =>
      (!components.length || components.includes(item.component)) &&
      (!tags.length || tags.some((value) => item.tags.includes(value))) &&
      terms.every((term) =>
        [item.title, item.description, item.name, ...item.tags]
          .join(" ")
          .toLowerCase()
          .includes(term)
      )
  )
}
