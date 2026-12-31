import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { pageMetadata } from "@/lib/discovery"
import { LEGAL, LEGAL_UPDATED } from "@/lib/legal"
import { expandedCatalog } from "@/lib/catalog-release"

type Params = Promise<{ page: string }>

export function generateStaticParams() {
  return Object.keys(LEGAL)
    .filter((page) => expandedCatalog || page === "privacy")
    .map((page) => ({ page }))
}

export const dynamicParams = false

export async function generateMetadata({
  params,
}: {
  params: Params
}): Promise<Metadata> {
  const { page: slug } = await params
  const page = LEGAL[slug]
  return page
    ? {
        ...pageMetadata(`/legal/${slug}`, page.title, page.description),
        robots: { index: false, follow: true },
      }
    : {}
}

export default async function LegalPage({ params }: { params: Params }) {
  const { page: slug } = await params
  const page = LEGAL[slug]
  if (!page || (!expandedCatalog && slug !== "privacy")) notFound()
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-10 px-4 py-12 sm:py-16">
      <header className="grid gap-2">
        <h1 className="text-3xl font-semibold tracking-tight">{page.title}</h1>
        <p className="text-sm text-muted-foreground">
          Last updated {LEGAL_UPDATED}
        </p>
      </header>
      {page.sections.map((section) => (
        <section key={section.heading} className="grid gap-3">
          <h2 className="font-medium">{section.heading}</h2>
          {section.body.map((paragraph) => (
            <p key={paragraph} className="text-sm/6 text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </section>
      ))}
    </main>
  )
}
