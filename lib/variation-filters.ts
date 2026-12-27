type Param = string | string[] | undefined

export type VariationFilters = { component?: Param; tag?: Param; q?: string }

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
  }
}

export function galleryHref({
  component,
  tag,
  q,
  example,
  page,
}: VariationFilters & { example?: string; page?: number }) {
  const params = new URLSearchParams()
  for (const value of filterValues(component)) params.append("component", value)
  for (const value of filterValues(tag)) params.append("tag", value)
  if (q?.trim()) params.set("q", q)
  if (example) params.set("example", example)
  if (page && page > 1) params.set("page", String(page))
  const query = params.toString()
  return query ? `/variations?${query}` : "/variations"
}
