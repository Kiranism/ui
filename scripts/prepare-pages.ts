// Fail before publishing if a static route, registry item or search index is
// missing, or if the export exceeds the limits of the Cloudflare Pages free plan.
import { strict as assert } from "node:assert"
import { readdirSync, readFileSync, rmSync, statSync } from "node:fs"
import { join } from "node:path"

import { expandedCatalog } from "../lib/catalog-release"
import { exampleFiles, variations } from "../registry/__index__"
import registry from "../registry.json"

// Next writes an HTML error shell and RSC payload even for notFound().
// Let Pages serve its real 404 for the unreleased block viewer.
if (!expandedCatalog) rmSync("out/view", { recursive: true, force: true })

const files = new Set<string>()
for (const entry of readdirSync("out", {
  recursive: true,
  withFileTypes: true,
})) {
  if (!entry.isFile()) continue
  const path = join(entry.parentPath, entry.name)
  assert(
    statSync(path).size <= 25 * 1024 * 1024,
    `Oversized Pages file: ${path}`
  )
  files.add(path)
}
assert(files.size <= 20_000, `Too many Pages files: ${files.size}`)

function expectFile(path: string) {
  assert(files.has(join("out", path)), `Missing exported file: ${path}`)
}

for (const page of ["index", "docs", "variations", "404"])
  expectFile(`${page}.html`)
for (const page of readdirSync("content/docs/components")) {
  if (page.endsWith(".mdx"))
    expectFile(`docs/components/${page.slice(0, -4)}.html`)
}
const blocks = new Set(
  registry.items
    .filter((item) => item.type === "registry:block")
    .map((item) => item.name)
)
for (const [name, file] of Object.entries(exampleFiles)) {
  if (
    !file.pro &&
    (expandedCatalog || !blocks.has(name.replace(/-demo$/, "")))
  ) {
    expectFile(`variation-preview/${name}.html`)
  }
}
const search = JSON.parse(readFileSync("out/api/search", "utf8"))
assert(
  search.type === "advanced" && Object.keys(search).length > 1,
  "Missing static search index"
)
const index = JSON.parse(readFileSync("out/r/registry.json", "utf8"))
const names = new Set<string>(
  index.items.map((item: { name: string }) => item.name)
)
for (const name of names) {
  assert(expandedCatalog || !blocks.has(name), `Unreleased block: ${name}`)
  expectFile(`r/${name}.json`)
}
for (const { name } of variations)
  assert(names.has(name), `Missing variation: ${name}`)
console.log(
  `[pages] Checked ${files.size} files, ${names.size} items and ${variations.length} variations.`
)
