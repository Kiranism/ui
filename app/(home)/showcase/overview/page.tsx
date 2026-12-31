import { absolute, breadcrumb, pageMetadata } from "@/lib/discovery"
import { StructuredData } from "@/components/structured-data"
import Link from "next/link"

import { ClientPreview } from "@/components/client-preview"
import { buttonVariants } from "@/components/ui/button"
import { Overview01 } from "@/registry/blocks/overview-01/overview-01"
import { expandedCatalog } from "@/lib/catalog-release"

export const metadata = pageMetadata(
  "/showcase/overview",
  "React dashboard with UI SDK agent actions",
  "Try the free UI SDK dashboard. Select a reporting period, review the charts, and export the matching CSV with an agent or by hand."
)

export default function OverviewShowcasePage() {
  return (
    <main className="registry-container flex flex-1 flex-col gap-6 py-9 sm:py-12">
      <StructuredData
        graph={[
          {
            "@type": "WebPage",
            name: "Free dashboard workflow",
            url: absolute("/showcase/overview"),
            description: metadata.description,
          },
          breadcrumb([["Dashboard showcase", "/showcase/overview"]]),
        ]}
      />
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight">
            Free dashboard workflow
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
            In Traffic report, choose Prepare Q2 with agent or select a period
            yourself. Review the filtered charts, then download the matching
            CSV.
          </p>
        </div>
        {expandedCatalog && (
          <Link
            href="/docs/blocks/overview-01#installation"
            className={buttonVariants({ variant: "outline" })}
          >
            Installation and source
          </Link>
        )}
      </header>
      <div className="rounded-2xl border bg-background">
        <ClientPreview fallback={<div className="min-h-80" />}>
          <Overview01 guided />
        </ClientPreview>
      </div>
    </main>
  )
}
