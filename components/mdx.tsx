import defaultMdxComponents from "fumadocs-ui/mdx"
import { Step, Steps } from "fumadocs-ui/components/steps"
import { Tab, Tabs } from "fumadocs-ui/components/tabs"
import { TypeTable } from "fumadocs-ui/components/type-table"
import type { MDXComponents } from "mdx/types"
import type { ReactNode } from "react"
import { expandedCatalog } from "@/lib/catalog-release"

import { BlockPreview } from "@/components/docs/block-preview"
import { ComponentInstallation } from "@/components/docs/component-installation"
import { ComponentPreview } from "@/components/docs/component-preview"
import { PackageManagerCommand } from "@/components/docs/package-manager-command"
import { Variations } from "@/components/docs/variations"

function ExpandedCatalog({ children }: { children: ReactNode }) {
  return expandedCatalog ? children : null
}

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    Tab,
    Tabs,
    Step,
    Steps,
    TypeTable,
    BlockPreview,
    ComponentPreview,
    ComponentInstallation,
    PackageManagerCommand,
    Variations,
    ExpandedCatalog,
    ...components,
  } satisfies MDXComponents
}

export const useMDXComponents = getMDXComponents

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>
}
