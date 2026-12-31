import { Suspense } from "react"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeftIcon } from "lucide-react"

import { PreviewMode } from "@/components/docs/preview-mode"
import { ComponentPreview } from "@/components/docs/component-preview"
import { VariationInstall } from "@/components/docs/variation-install"
import { expandedCatalog } from "@/lib/catalog-release"
import { blockItems } from "@/lib/registry"
import { componentTitle, galleryHref, variationHref } from "@/lib/variations"
import { exampleFiles, examples, variations } from "@/registry/__index__"

export const metadata: Metadata = { robots: { index: false, follow: false } }

function isPublicPreview(name: string) {
  return (
    exampleFiles[name]?.pro === false &&
    (expandedCatalog ||
      !blockItems.some((block) => name === `${block.name}-demo`))
  )
}

export const dynamicParams = false

export function generateStaticParams() {
  return Object.keys(examples)
    .filter(isPublicPreview)
    .map((name) => ({ name }))
}

export default async function VariationPreviewPage({
  params,
}: {
  params: Promise<{ name: string }>
}) {
  const { name } = await params
  const load = examples[name]
  if (!load || !isPublicPreview(name)) notFound()
  const { default: Preview } = await load()
  const item = variations.find((item) => item.name === name)
  return (
    <Suspense fallback={null}>
      <PreviewMode demo={<Preview />}>
        {item && <VariationDetail item={item} />}
      </PreviewMode>
    </Suspense>
  )
}

function VariationDetail({ item }: { item: (typeof variations)[number] }) {
  const { name } = item
  const boardLink = `${galleryHref({ component: item.component })}#${encodeURIComponent(item.name)}`

  return (
    <main
      data-component-family={item.component}
      data-registry-item={item.name}
      className="mx-auto grid w-full max-w-4xl gap-5 px-4 py-8 sm:px-6 sm:py-12"
    >
      <nav
        aria-label="Variation links"
        className="flex flex-wrap items-center justify-between gap-3 text-sm"
      >
        <Link
          href={boardLink}
          className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground hover:underline"
        >
          <ArrowLeftIcon aria-hidden="true" className="size-4" />
          {componentTitle(item.component)} variations
        </Link>
        <Link
          href={variationHref(item)}
          className="text-muted-foreground hover:text-foreground hover:underline"
        >
          Component docs
        </Link>
      </nav>
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          {item.title}
        </h1>
        {item.description && (
          <p className="text-sm text-muted-foreground">{item.description}</p>
        )}
      </header>
      <ComponentPreview name={name} />
      <VariationInstall name={name} />
    </main>
  )
}
