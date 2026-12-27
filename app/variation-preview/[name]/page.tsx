import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeftIcon } from "lucide-react"

import { ClientPreview } from "@/components/client-preview"
import { AgentPreviewBridge } from "@/components/docs/agent-preview"
import { ComponentPreview } from "@/components/docs/component-preview"
import { VariationInstall } from "@/components/docs/variation-install"
import { expandedCatalog } from "@/lib/catalog-release"
import { blockItems } from "@/lib/registry"
import { componentTitle, galleryHref, variationHref } from "@/lib/variations"
import { exampleFiles, examples, variations } from "@/registry/__index__"

export const metadata: Metadata = { robots: { index: false, follow: false } }

export default async function VariationPreviewPage({
  params,
  searchParams,
}: {
  params: Promise<{ name: string }>
  searchParams: Promise<{ agent?: string; inline?: string; tab?: string }>
}) {
  const [{ name }, query] = await Promise.all([params, searchParams])
  if (
    !expandedCatalog &&
    blockItems.some((block) => name === `${block.name}-demo`)
  )
    notFound()
  const item = variations.find((item) => item.name === name)
  const load = examples[name]
  const agentPreview =
    query.inline === "1" &&
    query.agent === "1" &&
    exampleFiles[name]?.pro === false
  if (!load) notFound()

  if (query.inline === "1" && (item || agentPreview)) {
    const { default: Preview } = await load()
    return (
      <main className="flex min-h-svh min-w-0 items-center justify-center bg-background p-2">
        <ClientPreview>
          <Preview />
          {agentPreview && <AgentPreviewBridge />}
        </ClientPreview>
      </main>
    )
  }

  if (!item) notFound()
  const boardLink = `${galleryHref({ component: item.component })}#${encodeURIComponent(item.name)}`

  return (
    <main className="mx-auto grid w-full max-w-4xl gap-5 px-4 py-8 sm:px-6 sm:py-12">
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
      <ComponentPreview
        name={name}
        defaultTab={query.tab === "code" ? "code" : "preview"}
      />
      <VariationInstall name={name} />
    </main>
  )
}
