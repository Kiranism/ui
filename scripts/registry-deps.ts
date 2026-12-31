// Derives every item's `registryDependencies` and npm `dependencies` from the
// imports in its files, so registry.json can't drift from the code.
//
//   bun scripts/registry-deps.ts          rewrite registry.json
//   bun scripts/registry-deps.ts --check  exit 1 if the registry is out of date
//
// - `@/components/ui/<name>` is shadcn's official UI SDK part: a bare
//   registryDependency (`"button"`), resolved against the installer's style
//   (`ui-sdk-nova` after `shadcn init --base ui-sdk`).
// - `@/registry/{components,hooks,lib,blocks}/...` is one of our free items:
//   `@kiranism/<name>`.
// - Any other bare import is an npm dependency (UI SDK and Tiptap pinned to our
//   version: Tiptap's packages only work together at one version).
import { existsSync, readFileSync, writeFileSync } from "node:fs"

import { packageName, sourceImports } from "../lib/registry-imports"

type RegistryFile = { path: string }
type RegistryItem = {
  name: string
  files?: RegistryFile[]
  dependencies?: string[]
  registryDependencies?: string[]
}
type Registry = { items: RegistryItem[] }

const check = process.argv.includes("--check")
const pkg = JSON.parse(readFileSync("package.json", "utf8")) as {
  dependencies: Record<string, string>
}
const pinned = (name: string) =>
  /^@(ui-sdk|tiptap)\//.test(name) ? `${name}@${pkg.dependencies[name]}` : name

const IMPLICIT = /^(react|react-dom|next)(\/|$)/
const publicRegistry = JSON.parse(
  readFileSync("registry.json", "utf8")
) as Registry
const publicFileOwners = new Map(
  publicRegistry.items.flatMap((item) =>
    (item.files ?? []).map(
      (file) => [file.path.replace(/\.(ts|tsx)$/, ""), item.name] as const
    )
  )
)

function registryName(specifier: string, ownFiles: Set<string>) {
  const file = specifier.replace("@/", "")
  if ([".ts", ".tsx"].some((ext) => ownFiles.has(file + ext))) return null
  if (specifier === "@/lib/utils") return "utils"
  const ui = specifier.match(/^@\/components\/ui\/([^/]+)$/)
  if (ui) return ui[1]
  // An auxiliary file installs with its owning item, not as a standalone URL.
  const owner = publicFileOwners.get(file)
  if (owner) return `@kiranism/${owner}`
  const block = specifier.match(/^@\/registry\/blocks\/([^/]+)\//)
  if (block) return `@kiranism/${block[1]}`
  const own = specifier.match(
    /^@\/registry\/(?:components|hooks|lib)\/([^/]+)$/
  )
  if (own) return `@kiranism/${own[1]}`
  throw new Error(`[registry-deps] unknown import ${specifier}`)
}

function derive(item: RegistryItem) {
  const ownFiles = new Set((item.files ?? []).map((file) => file.path))
  const npm = new Set<string>()
  const registry = new Set<string>()
  for (const file of item.files ?? []) {
    if (!existsSync(file.path)) {
      throw new Error(`[registry-deps] ${item.name}: missing ${file.path}`)
    }
    const code = readFileSync(file.path, "utf8")
    for (const { specifier } of sourceImports(code)) {
      if (specifier.startsWith(".")) continue
      if (specifier.startsWith("@/")) {
        const name = registryName(specifier, ownFiles)
        if (name && name !== `@kiranism/${item.name}`) registry.add(name)
      } else if (!IMPLICIT.test(specifier)) {
        npm.add(pinned(packageName(specifier)))
      }
    }
  }
  // React has a core peer dependency. Existing projects may still have an
  // older beta, so keep both versions aligned with the manual install guide.
  if (npm.has(pinned("@ui-sdk/react"))) npm.add(pinned("@ui-sdk/core"))
  return { npm: [...npm].sort(), registry: [...registry].sort() }
}

let stale = 0
const registry = publicRegistry
const file = "registry.json"
for (const item of registry.items) {
  const { npm, registry: deps } = derive(item)
  const next = { ...item }
  if (npm.length) next.dependencies = npm
  else delete next.dependencies
  if (deps.length) next.registryDependencies = deps
  else delete next.registryDependencies
  if (JSON.stringify(next) !== JSON.stringify(item)) {
    stale++
    if (check)
      console.error(`[registry-deps] ${file}: ${item.name} is out of date`)
    Object.assign(item, next)
    if (!npm.length) delete item.dependencies
    if (!deps.length) delete item.registryDependencies
  }
}
if (!check) writeFileSync(file, `${JSON.stringify(registry, null, 2)}\n`)

if (check && stale) process.exit(1)
console.log(
  `[registry-deps] ${check ? "checked" : "updated"}; ${stale} item(s) changed`
)
