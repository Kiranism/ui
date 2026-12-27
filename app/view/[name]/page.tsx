import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { ClientPreview } from "@/components/client-preview"
import { blockItems, getRegistryItem } from "@/lib/registry"
import { expandedCatalog } from "@/lib/catalog-release"
import { examples } from "@/registry/__index__"

// Renders a block on its own page so the gallery can frame it in an iframe and
// show it at real desktop, tablet and phone widths.

export function generateStaticParams() {
  return expandedCatalog ? blockItems.map((item) => ({ name: item.name })) : []
}

export const dynamicParams = false

export async function generateMetadata(
  props: PageProps<"/view/[name]">
): Promise<Metadata> {
  if (!expandedCatalog) notFound()
  const { name } = await props.params
  return {
    title: getRegistryItem(name).title,
    robots: { index: false },
  }
}

export default async function BlockViewPage(props: PageProps<"/view/[name]">) {
  if (!expandedCatalog) notFound()
  const { name } = await props.params
  const load = examples[`${name}-demo`]
  if (!load) notFound()

  const { default: Demo } = await load()

  return (
    <div className="flex min-h-svh flex-col bg-background">
      <ClientPreview>
        <Demo />
      </ClientPreview>
    </div>
  )
}
