import { Suspense } from "react"
import type { Metadata } from "next"

import { variationFacets, variations } from "@/lib/variations"
import { VariationGallery } from "./variation-gallery"

export const metadata: Metadata = {
  title: "Variations",
  description:
    "Browse live UI examples by component or tag, view their source, and install the variations you need.",
}

export default function VariationsPage() {
  const facets = variationFacets(variations, {})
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

      <Suspense fallback={<p role="status">Loading variations…</p>}>
        <VariationGallery {...facets} />
      </Suspense>
    </main>
  )
}
