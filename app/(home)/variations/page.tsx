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
    <main className="registry-container flex flex-1 flex-col gap-6 pt-10 pb-12 sm:gap-8 sm:pt-14">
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
      <header className="text-center">
        <h1 className="relative inline-block text-5xl font-medium tracking-[-0.065em] sm:text-6xl">
          Variations
          <sup className="absolute start-full top-0 ms-2 mt-1 font-mono text-xs leading-none font-medium tracking-normal text-muted-foreground sm:mt-1.5 sm:text-sm">
            {variations.length}
          </sup>
        </h1>
        <p className="sr-only">{description}</p>
      </header>
      <Suspense
        fallback={
          <div
            role="status"
            className="mx-auto h-12 w-full max-w-lg rounded-full border"
          >
            <span className="sr-only">Loading variations…</span>
          </div>
        }
      >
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
