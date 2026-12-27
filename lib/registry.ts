import { readFile } from "node:fs/promises"
import path from "node:path"

import registry from "@/registry.json"
import { rewriteRegistryImports } from "@/lib/registry-imports"

export type RegistryFile = { path: string; type: string; target?: string }

export type RegistryItem = {
  name: string
  type: string
  title?: string
  description?: string
  dependencies?: string[]
  registryDependencies?: string[]
  files: RegistryFile[]
  categories?: string[]
  meta?: { iframeHeight?: number }
}

export const registryItems = registry.items as RegistryItem[]

export const blockItems = registryItems.filter(
  (item) => item.type === "registry:block"
)

export function getRegistryItem(name: string) {
  const item = registryItems.find((entry) => entry.name === name)
  if (!item) throw new Error(`[registry] Unknown item "${name}"`)
  return item
}

export function readRegistryFile(file: string) {
  // Scoped to registry/ so output file tracing doesn't pull in the whole project.
  const relative = file.replace(/^registry\//, "")
  return readFile(path.join(process.cwd(), "registry", relative), "utf8")
}

// Rewrite registry aliases to the paths users get after `shadcn add`.
export async function readRegistrySource(file: string) {
  return rewriteRegistryImports(await readRegistryFile(file)).trimEnd()
}

const targetDirs: Record<string, string> = {
  "registry:component": "components",
  "registry:ui": "components/ui",
  "registry:hook": "hooks",
  "registry:lib": "lib",
}

export function getTargetPath(file: RegistryFile) {
  if (file.target) return file.target
  return `${targetDirs[file.type] ?? "components"}/${path.basename(file.path)}`
}
