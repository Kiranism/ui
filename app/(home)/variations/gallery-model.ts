import type { Variation } from "@/registry/__index__"
import {
  filterVariations,
  filterValues,
  type VariationFilters,
} from "@/lib/variation-filters"

// One home for every family. Tags still allow cross-category searches.
export const categories = {
  Inputs: [
    "autocomplete",
    "button",
    "calendar",
    "checkbox",
    "checkbox-group",
    "color-picker",
    "combobox",
    "composer",
    "date-input",
    "date-picker",
    "faceted",
    "field",
    "fieldset",
    "file-input",
    "form",
    "group",
    "image-cropper",
    "input",
    "input-group",
    "label",
    "listbox",
    "number-input",
    "otp-field",
    "password-input",
    "preferences",
    "radio-group",
    "rating",
    "select",
    "slider",
    "switch",
    "textarea",
    "time-input",
    "toggle",
    "toggle-group",
    "token-input",
    "transfer-list",
    "trigger-menu",
    "ui-sdk-textarea",
    "wheel-picker",
  ],
  Data: [
    "area-chart-card",
    "avatar",
    "card",
    "file-preview",
    "frame",
    "heading",
    "kanban",
    "lasso",
    "meter",
    "recent-sales",
    "resizable",
    "scheduler",
    "separator",
    "sortable",
    "stat-card",
    "swipe-list",
    "table",
    "timeline",
    "tree",
    "waterfall",
    "widget-grid",
  ],
  Feedback: [
    "alert",
    "alert-dialog",
    "badge",
    "chat",
    "dialog",
    "drawer",
    "empty",
    "info-button",
    "infobar",
    "loading-button",
    "notification-card",
    "popover",
    "preview-card",
    "progress",
    "sheet",
    "skeleton",
    "spinner",
    "toast",
    "tooltip",
  ],
  Navigation: [
    "accordion",
    "breadcrumb",
    "carousel",
    "collapsible",
    "command",
    "context-menu",
    "kbd",
    "menu",
    "menubar",
    "navigation",
    "pagination",
    "scroll-area",
    "segmented-control",
    "shortcuts-dialog",
    "stepper",
    "tabs",
    "theme-toggle",
    "toolbar",
  ],
}

const featured = [
  "color-picker-swatches",
  "stat-card-sparkline",
  "notification-card-invitation",
  "slider-price-histogram",
  "otp-field-with-separator",
  "segmented-control-icons",
  "area-chart-card-range",
  "faceted-removable-chips",
  "switch-description",
  "theme-toggle-appearance",
  "rating-half",
  "stat-card-channel-split",
]

// Start with the curated examples, then rotate through families so a large
// family such as Button never takes over an entire page.
export function galleryOrder(items: readonly Variation[]) {
  const byName = new Map(items.map((item) => [item.name, item]))
  const picks = featured.flatMap((name) => byName.get(name) ?? [])
  const families = Map.groupBy(
    items.filter((item) => !featured.includes(item.name)),
    (item) => item.component
  )
  const rounds: Variation[][] = []
  for (const family of families.values()) {
    family.forEach((item, index) => (rounds[index] ??= []).push(item))
  }
  return [...picks, ...rounds.flat()]
}

export function galleryPage(
  items: readonly Variation[],
  filters: VariationFilters,
  saved: ReadonlySet<string>,
  requested: number,
  example: string | null
) {
  const families = Object.entries(categories).find(
    ([category]) => category === filters.category
  )?.[1]
  const results = filterVariations(items, filters).filter(
    (item) =>
      (!families || families.includes(item.component)) &&
      (!filters.saved || saved.has(item.name))
  )
  // Old /variations?component=button#button-… links target any item in a family.
  const size =
    filterValues(filters.component).length === 1
      ? Math.max(1, results.length)
      : 18
  const pages = Math.max(1, Math.ceil(results.length / size))
  const index = example
    ? results.findIndex((item) => item.name === example)
    : -1
  const page =
    index >= 0
      ? Math.floor(index / size) + 1
      : Number.isSafeInteger(requested) && requested > 0
        ? Math.min(requested, pages)
        : 1
  return {
    page,
    pages,
    total: results.length,
    visible: results.slice((page - 1) * size, page * size),
  }
}
