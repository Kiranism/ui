"use client"

import { lazy, Suspense } from "react"
import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { ClientPreview } from "@/components/client-preview"
import { cn } from "@/lib/utils"
import { examples, type Variation } from "@/registry/__index__"

// Register lazy components once so filtering never remounts an unchanged demo.
const previews = Object.fromEntries(
  Object.entries(examples).map(([name, load]) => [name, lazy(load)])
)

const wideComponents = new Set([
  "chat",
  "frame",
  "image-cropper",
  "kanban",
  "lasso",
  "scheduler",
  "sortable",
  "table",
  "timeline",
  "transfer-list",
  "waterfall",
  "widget-grid",
])

// These demos register shortcuts or draw notifications outside their own surface.
const isolatedComponents = new Set([
  "command",
  "composer",
  "shortcuts-dialog",
  "toast",
])

export function VariationBoard({
  items,
  highlighted,
}: {
  items: readonly Variation[]
  highlighted?: string
}) {
  return (
    <div className="not-prose @container min-w-0">
      <ul className="m-0 flex list-none flex-wrap items-stretch gap-3 p-0">
        {items.map((item) => (
          <VariationTile
            key={item.name}
            item={item}
            highlighted={item.name === highlighted}
          />
        ))}
      </ul>
    </div>
  )
}

function VariationTile({
  item,
  highlighted,
}: {
  item: Variation
  highlighted: boolean
}) {
  const wide = wideComponents.has(item.component)
  const previewHref = `/variation-preview/${encodeURIComponent(item.name)}`

  return (
    <li
      id={item.name}
      className={cn(
        "flex w-full min-w-0 shrink-0 scroll-mt-24 flex-col rounded-xl border bg-card",
        !wide &&
          "@min-[34rem]:w-[calc(50%-0.375rem)] @min-[60rem]:w-[calc(33.333333%-0.5rem)]",
        highlighted && "border-primary/65 ring-1 ring-primary/20",
        "target:border-primary/65 target:ring-1 target:ring-primary/20"
      )}
    >
      <div
        className={cn(
          "flex min-w-0 flex-1 items-center justify-center rounded-t-[inherit] bg-background p-4",
          wide ? "min-h-56 sm:p-6" : "min-h-32"
        )}
      >
        <VariationDemo item={item} />
      </div>
      <Link
        href={previewHref}
        data-component-family={item.component}
        prefetch={false}
        className="group/variation grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-b-[inherit] border-t bg-muted/50 px-3 py-3 transition-colors duration-150 outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset sm:px-4"
      >
        <h3
          className="truncate text-xs leading-snug font-medium"
          title={item.title}
        >
          {item.title}
        </h3>
        <ArrowRightIcon
          aria-hidden="true"
          className="size-4 shrink-0 text-muted-foreground group-hover/variation:text-foreground group-focus-visible/variation:text-foreground"
        />
      </Link>
    </li>
  )
}

// Shared by the docs board and the gallery. Keep shortcut-driven demos in
// their own document even when they're shown as gallery thumbnails.
export function VariationDemo({ item }: { item: Variation }) {
  const isolated = isolatedComponents.has(item.component)
  const Preview = isolated ? undefined : previews[item.name]
  if (!isolated && !Preview)
    throw new Error(`[variations] Missing preview for "${item.name}"`)
  const previewHref = `/variation-preview/${encodeURIComponent(item.name)}`

  return Preview ? (
    <div className="flex w-full min-w-0 items-center justify-center">
      <ClientPreview>
        <Suspense fallback={null}>
          <Preview />
        </Suspense>
      </ClientPreview>
    </div>
  ) : (
    <iframe
      title={`${item.title} interactive preview`}
      src={`${previewHref}?inline=1`}
      loading="lazy"
      className={cn(
        "w-full",
        item.component === "composer" || item.component === "toast"
          ? "h-60"
          : "h-28"
      )}
    />
  )
}
