import { Suspense } from "react"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeftIcon } from "lucide-react"

import { StructuredData } from "@/components/structured-data"
import { absolute, breadcrumb, pageMetadata } from "@/lib/discovery"
import { registryItemUrl } from "@/lib/site"
import { PreviewMode } from "@/components/docs/preview-mode"
import { ComponentPreview } from "@/components/docs/component-preview"
import { VariationInstall } from "@/components/docs/variation-install"
import { expandedCatalog } from "@/lib/catalog-release"
import { blockItems } from "@/lib/registry"
import { componentTitle, galleryHref, variationHref } from "@/lib/variations"
import { exampleFiles, examples, variations } from "@/registry/__index__"

type Params = { params: Promise<{ name: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { name } = await params
  const item = variations.find((v) => v.name === name)
  if (!item || !isPublicPreview(name))
    return { robots: { index: false, follow: false } }
  const family = componentTitle(item.component)
  const label = item.title.toLowerCase().includes(family.toLowerCase())
    ? "React UI SDK"
    : `React ${family}`
  return pageMetadata(
    `/variation-preview/${name}`,
    `${item.title} · ${label}`,
    `${item.description ?? item.title} Try “${item.title}” in React and install the source with shadcn.`,
    true
  )
}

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

export default async function VariationPreviewPage({ params }: Params) {
  const { name } = await params
  const load = examples[name]
  if (!load || !isPublicPreview(name)) notFound()
  const { default: Preview } = await load()
  const item = variations.find((item) => item.name === name)
  // The export cannot read ?inline or ?tab. Serve the full document to
  // crawlers and non-JS clients while PreviewMode resolves the client view.
  const detail = item ? <VariationDetail item={item} /> : null
  return (
    <Suspense fallback={detail}>
      <PreviewMode demo={<Preview />}>{detail}</PreviewMode>
    </Suspense>
  )
}

function VariationDetail({ item }: { item: (typeof variations)[number] }) {
  const { name } = item
  const path = `/variation-preview/${name}`
  const family = componentTitle(item.component)
  const boardLink = `${galleryHref({ component: item.component })}#${encodeURIComponent(item.name)}`

  return (
    <main
      data-component-family={item.component}
      data-registry-item={item.name}
      className="mx-auto grid w-full max-w-4xl gap-5 px-4 py-8 sm:px-6 sm:py-12"
    >
      <StructuredData
        graph={[
          {
            "@type": "TechArticle",
            headline: item.title,
            description: item.description,
            url: absolute(path),
            inLanguage: "en",
            about: `React ${family}`,
            hasPart: {
              "@type": "SoftwareSourceCode",
              name: item.name,
              url: registryItemUrl(name),
              programmingLanguage: "TypeScript",
              runtimePlatform: "React",
            },
          },
          breadcrumb([
            ["Docs", "/docs"],
            [family, `/docs/components/${item.component}`],
            [item.title, path],
          ]),
        ]}
      />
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
          {family} docs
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
      <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
        <Link href="/docs/installation" className="hover:underline">
          UI SDK setup
        </Link>
        <a href={`${path}.md`} type="text/markdown" className="hover:underline">
          View as Markdown
        </a>
        <a href={registryItemUrl(name)} className="hover:underline">
          Registry JSON
        </a>
      </div>
    </main>
  )
}
