// Runs after `shadcn build`. Makes the published JSON installable without any
// namespace setup: `@kiranism/*` registry dependencies become absolute URLs and
// `@/registry/*` imports become the paths the CLI writes files to.
import { readdirSync, readFileSync, unlinkSync, writeFileSync } from "node:fs"
import path from "node:path"

import {
  REGISTRY_NAMESPACE,
  resolveRegistryDependency,
  rewriteRegistryImports,
} from "../lib/registry-imports"
import { siteConfig } from "../lib/site"
import { expandedCatalog } from "../lib/catalog-release"
import registry from "../registry.json"

type BuiltItem = {
  registryDependencies?: string[]
  files?: { content?: string }[]
}

// `bun scripts/postbuild-registry.ts [outDir]`; the Pro build passes its own.
const outDir = path.join(process.cwd(), process.argv[2] ?? "public/r")
let publicNames: Set<string> | undefined
if (outDir === path.join(process.cwd(), "public/r") && !expandedCatalog) {
  const items = registry.items.filter((item) => item.type !== "registry:block")
  publicNames = new Set(items.map((item) => item.name))
  for (const item of items) {
    for (const dependency of item.registryDependencies ?? []) {
      if (
        dependency.startsWith(REGISTRY_NAMESPACE) &&
        !publicNames.has(dependency.slice(REGISTRY_NAMESPACE.length))
      ) {
        throw new Error(
          `V1 item ${item.name} depends on deferred item ${dependency}`
        )
      }
    }
  }

  const indexPath = path.join(outDir, "registry.json")
  const index = JSON.parse(readFileSync(indexPath, "utf8")) as {
    items: { name: string }[]
  }
  index.items = index.items.filter((item) => publicNames?.has(item.name))
  writeFileSync(indexPath, `${JSON.stringify(index, null, 2)}\n`)
}
let count = 0

for (const file of readdirSync(outDir)) {
  if (!file.endsWith(".json") || file === "registry.json") continue
  const filePath = path.join(outDir, file)
  if (publicNames && !publicNames.has(file.slice(0, -5))) {
    unlinkSync(filePath)
    continue
  }
  const item = JSON.parse(readFileSync(filePath, "utf8")) as BuiltItem

  item.registryDependencies = item.registryDependencies?.map((dep) =>
    resolveRegistryDependency(dep, siteConfig.url)
  )
  for (const entry of item.files ?? []) {
    if (entry.content) entry.content = rewriteRegistryImports(entry.content)
  }

  writeFileSync(filePath, `${JSON.stringify(item, null, 2)}\n`)
  count++
}

console.log(
  `[registry] post-processed ${count} items in ${path.relative(process.cwd(), outDir)} for ${siteConfig.url}`
)
