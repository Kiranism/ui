import { expect, test } from "vitest"
import { variations } from "@/registry/__index__"
import { readFilters, galleryHref } from "@/lib/variation-filters"
import { variationFacets } from "@/lib/variations"
import {
  categories,
  galleryOrder,
  galleryPage,
  resolveComponentSearch,
} from "./gallery-model"

const catalog = galleryOrder(variations)
const saved = new Set(["stat-card-sparkline", "color-picker-swatches"])

test("each family belongs to exactly one category", () => {
  expect(Object.values(categories).flat().sort()).toEqual(
    [...new Set(variations.map((item) => item.component))].sort()
  )
})

test("featured rows are varied and paging visits every example once", () => {
  const first = galleryPage(catalog, {}, saved, 1, null)
  expect(first.visible.slice(0, 3).map((item) => item.name)).toEqual([
    "color-picker-swatches",
    "stat-card-sparkline",
    "notification-card-invitation",
  ])
  const all = Array.from(
    { length: first.pages },
    (_, i) => galleryPage(catalog, {}, saved, i + 1, null).visible
  ).flat()
  expect(all.map((item) => item.name).sort()).toEqual(
    variations.map((item) => item.name).sort()
  )
  expect(galleryPage(catalog, {}, saved, 999, null).page).toBe(first.pages)
  expect(galleryPage(catalog, {}, saved, 0, null).page).toBe(1)
})

test("an example link wins over pagination and old component fragments stay reachable", () => {
  const last = catalog.at(-1)!
  const linked = galleryPage(catalog, {}, saved, 1, last.name)
  expect(linked.visible).toContain(last)
  const buttons = galleryPage(catalog, { component: "button" }, saved, 5, null)
  expect(buttons.pages).toBe(1)
  expect(buttons.visible).toHaveLength(
    variations.filter((v) => v.component === "button").length
  )
})

test("search, tags, category, and bookmarks compose and survive view changes", () => {
  const params = readFilters({
    category: "Data",
    q: "weekly",
    tag: ["dashboard", "sparkline"],
    saved: "1",
    view: "list",
  })
  const results = galleryPage(catalog, params, saved, 1, null)
  expect(results.visible.map((v) => v.name)).toEqual(["stat-card-sparkline"])
  expect(galleryPage(catalog, params, new Set(), 1, null).visible).toEqual([])
  expect(galleryHref({ ...params, page: 2 })).toBe(
    "/variations?tag=dashboard&tag=sparkline&q=weekly&category=Data&saved=1&view=list&page=2"
  )
})

test("typing any component label or slug shows exactly its entire family on one page", () => {
  const { components } = variationFacets(variations, {})
  for (const { value, label } of components) {
    const expected = catalog.filter((item) => item.component === value)
    for (const q of [label, value, value.replaceAll("-", "").toUpperCase()]) {
      const filters = resolveComponentSearch({ q }, components)
      const page = galleryPage(catalog, filters, saved, 1, null)
      expect(page.visible, q).toEqual(expected)
      expect(page.pages, q).toBe(1)
    }
  }
})

test("common plurals work and more specific searches still respect other filters", () => {
  const { components } = variationFacets(variations, {})
  for (const [q, component] of [
    ["  TABS ", "tabs"],
    ["buttons", "button"],
    ["check boxes", "checkbox"],
    ["switches", "switch"],
  ]) {
    expect(resolveComponentSearch({ q }, components).component).toBe(component)
  }
  const filters = {
    q: "tabs",
    saved: true,
    tag: "navigation",
    category: "Navigation",
  }
  expect(resolveComponentSearch(filters, components)).toEqual({
    ...filters,
    q: undefined,
    component: "tabs",
  })
  for (const search of [
    { q: "tabs vertical" },
    { q: "icon", component: "button" },
    { q: "card", component: "input" },
  ]) {
    expect(resolveComponentSearch(search, components)).toEqual(search)
  }
})
