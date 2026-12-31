import { Suspense } from "react"
import Link from "next/link"
import { StructuredData } from "@/components/structured-data"
import { absolute, breadcrumb, pageMetadata } from "@/lib/discovery"

import { variationFacets, variations } from "@/lib/variations"
import { VariationGallery } from "./variation-gallery"

const description = `Browse ${variations.length} React examples built with UI SDK. Filter by component or tag, try Agent View, and install the source with shadcn.`
export const metadata = pageMetadata(
  "/variations",
  "React component variations for UI SDK",
  description
)

export default function VariationsPage() {
  const facets = variationFacets(variations, {})
  return (
    <main className="registry-container flex flex-1 flex-col gap-6 py-9 sm:py-12">
      <StructuredData
        graph={[
          {
            "@type": "CollectionPage",
            name: "React component variations",
            description,
            url: absolute("/variations"),
          },
          breadcrumb([["Variations", "/variations"]]),
        ]}
      />
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Variations
        </h1>
        <p className="text-sm text-muted-foreground">{description}</p>
      </header>

      <Suspense fallback={<p role="status">Loading variations…</p>}>
        <VariationGallery {...facets} />
      </Suspense>
      <details className="border-t pt-5 text-sm">
        <summary className="cursor-pointer font-medium">
          Browse all component families
        </summary>
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {facets.components.map(({ value, label, count }) => (
            <li key={value}>
              <Link
                prefetch={false}
                href={`/docs/components/${value}#variations`}
                className="hover:underline"
              >
                {label} <span className="text-muted-foreground">({count})</span>
              </Link>
            </li>
          ))}
        </ul>
      </details>
    </main>
  )
}
