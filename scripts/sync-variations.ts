// Keeps registry.json in step with registry/variations/: every variation file
// is one registry item, written from the header comment at the top of the
// file. Run before registry-deps (which fills in dependencies) and the index.
//
//   bun scripts/sync-variations.ts          rewrite registry.json
//   bun scripts/sync-variations.ts --check  exit 1 if it's out of date
//
// A variation file starts with:
//
//   /**
//    * @title Input with clear button
//    * @description Clears the field and keeps focus in it.
//    * @tags search, filter
//    */
//
// and default-exports a component that is both the docs preview and the code
// people install. Tests for it go beside it as <name>.test.tsx (see
// registry/variations.test.tsx for the checks every variation gets).
// Its item name is the file name, so make it descriptive:
// registry/variations/input/input-clear-button.tsx -> @kiranism/input-clear-button.
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs"
import path from "node:path"

type RegistryItem = {
  name: string
  type: string
  title?: string
  description?: string
  dependencies?: string[]
  registryDependencies?: string[]
  files: { path: string; type: string }[]
  categories?: string[]
}
type Registry = { items: RegistryItem[] }

export const VARIATION = "variation"

const check = process.argv.includes("--check")
const root = process.cwd()
const dir = path.join(root, "registry/variations")

function header(file: string) {
  const code = readFileSync(file, "utf8")
  const block = code.match(/\/\*\*([\s\S]*?)\*\//)?.[1] ?? ""
  const tag = (name: string) =>
    block
      .match(new RegExp(`@${name}\\s+([^\\n]+)`))?.[1]
      ?.replace(/\s*\*?\s*$/, "")
      .trim()
  const title = tag("title")
  if (!title) throw new Error(`[variations] ${file}: missing @title`)
  if (!/export default function/.test(code)) {
    throw new Error(`[variations] ${file}: needs a default export`)
  }
  return {
    title,
    description: tag("description"),
    tags: (tag("tags") ?? "")
      .split(",")
      .map((value) => value.trim())
      .filter(Boolean),
  }
}

const items: RegistryItem[] = existsSync(dir)
  ? readdirSync(dir)
      .sort()
      .flatMap((component) =>
        readdirSync(path.join(dir, component))
          // A variation's own tests sit beside it: <name>.test.tsx.
          .filter((file) => file.endsWith(".tsx") && !file.endsWith(".test.tsx"))
          .sort()
          .map((file) => {
            const filePath = `registry/variations/${component}/${file}`
            const name = file.replace(/\.tsx$/, "")
            if (!name.startsWith(`${component}-`)) {
              throw new Error(
                `[variations] ${filePath}: name it ${component}-<variation>.tsx`
              )
            }
            const meta = header(path.join(root, filePath))
            return {
              name,
              type: "registry:component",
              title: meta.title,
              ...(meta.description ? { description: meta.description } : {}),
              files: [{ path: filePath, type: "registry:component" }],
              categories: [VARIATION, component, ...meta.tags],
            }
          })
      )
  : []

const registryPath = path.join(root, "registry.json")
const registry = JSON.parse(readFileSync(registryPath, "utf8")) as Registry
const previous = new Map(
  registry.items
    .filter((item) => item.categories?.includes(VARIATION))
    .map((item) => [item.name, item])
)
const others = registry.items.filter(
  (item) => !item.categories?.includes(VARIATION)
)
for (const item of items) {
  if (others.some((other) => other.name === item.name)) {
    throw new Error(`[variations] ${item.name} clashes with a registry item`)
  }
}

// Keep the dependencies registry-deps derived last time; it refreshes them.
const next: Registry = {
  ...registry,
  items: [
    ...others,
    ...items.map((item) => {
      const old = previous.get(item.name)
      return {
        name: item.name,
        type: item.type,
        title: item.title,
        ...(item.description ? { description: item.description } : {}),
        ...(old?.dependencies?.length
          ? { dependencies: old.dependencies }
          : {}),
        ...(old?.registryDependencies?.length
          ? { registryDependencies: old.registryDependencies }
          : {}),
        files: item.files,
        categories: item.categories,
      }
    }),
  ],
}

const output = `${JSON.stringify(next, null, 2)}\n`
const current = readFileSync(registryPath, "utf8")
if (check) {
  if (output !== current) {
    console.error(
      "[variations] registry.json is out of date: run bun scripts/sync-variations.ts"
    )
    process.exit(1)
  }
} else if (output !== current) {
  writeFileSync(registryPath, output)
}
console.log(`[variations] ${items.length} variations in registry.json`)
