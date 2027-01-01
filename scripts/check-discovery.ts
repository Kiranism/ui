// Check the served HTML, not just React props or text embedded in RSC payloads.
import { strict as assert } from "node:assert"
import { createHash } from "node:crypto"
import { readFileSync, readdirSync } from "node:fs"
import { join } from "node:path"
import catalog from "../content/docs/components/meta.json"
import { absolute } from "../lib/discovery"
import { registryItemUrl } from "../lib/site"
import { variations } from "../registry/__index__"

const read = (path: string) => readFileSync(join("out", path), "utf8")
const sitemap = read("sitemap.xml")
const robots = read("robots.txt")
const index = read("llms.txt")
const full = read("llms-full.txt")
const guides = [
  "/docs",
  "/docs/installation",
  "/docs/agents",
  ...catalog.pages.map((name) => `/docs/components/${name}`),
]
const paths = [
  "/",
  "/variations",
  "/showcase/overview",
  ...guides,
  ...variations.map((v) => `/variation-preview/${v.name}`),
]
const locs = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), (m) => m[1])
assert.deepEqual(
  locs.sort(),
  paths.map(absolute).sort(),
  "Unexpected sitemap URLs"
)
assert(robots.includes(`Sitemap: ${absolute("/sitemap.xml")}`))
const titles = new Set<string>()
const descriptions = new Set<string>()
const links = new Map<string, string[]>()
for (const path of paths) {
  const url = absolute(path)
  const html = read(path === "/" ? "index.html" : path + ".html")
  const head = html.split("</head>", 1)[0]
  const normalized = url.replace(/\/$/, "")
  assert(
    head.includes(`rel="canonical" href="${normalized}"`),
    `Missing canonical for ${path}`
  )
  assert(
    head.includes(`property="og:url" content="${normalized}"`),
    `Missing OG URL for ${path}`
  )
  assert(
    !/name="robots"[^>]*noindex/.test(head),
    `Unexpected noindex on ${path}`
  )
  const title = head.match(/<title>([^<]+)<\/title>/)?.[1]
  const description = head.match(/name="description" content="([^"]+)"/)?.[1]
  assert(
    title && !titles.has(title),
    `Missing or duplicate title on ${path}: ${title}`
  )
  assert(
    description && !descriptions.has(description),
    `Missing or duplicate description on ${path}`
  )
  titles.add(title)
  descriptions.add(description)
  const body = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "")
  assert.equal(
    body.match(/<h1[ >]/g)?.length,
    1,
    `Expected one static heading on ${path}`
  )
  links.set(
    path,
    Array.from(
      body.matchAll(/<a\b[^>]*? href="(\/[^"#?]*)/g),
      (link) => link[1]
    )
  )
  const graph = html.match(
    /<script type="application\/ld\+json">([^<]+)<\/script>/
  )?.[1]
  assert(
    graph &&
      JSON.parse(graph)["@graph"].some(
        (node: { url: string }) => node.url === url
      ),
    `Missing structured data on ${path}`
  )
  if (path.startsWith("/docs") || path.startsWith("/variation-preview/")) {
    assert(
      head.includes(`href="${url}.md"`),
      `Missing Markdown alternate on ${path}`
    )
    const markdown = read(path + ".md")
    assert(markdown.includes(url), `Missing canonical link in ${path}.md`)
    if (path.startsWith("/docs/components/")) {
      const name = body.match(/data-registry-item="([^"]+)"/)?.[1]
      assert(name, `Missing registry item on ${path}`)
      const target = `@kiranism/${name}`
      assert(
        markdown.includes(`npx shadcn@latest add ${target}`) &&
          body
            .replace(/<[^>]+>/g, "")
            .includes(`npx shadcn@latest add ${target}`),
        `Mismatched CLI command in HTML or Markdown on ${path}`
      )
    }
    if (path.startsWith("/docs"))
      assert(index.includes(url + ".md"), `Missing guide in llms.txt: ${path}`)
    else {
      assert(
        full.includes(url + ".md"),
        `Missing example in llms-full.txt: ${path}`
      )
      const item = path.split("/").at(-1)!
      const command = `npx shadcn@latest add @kiranism/${item}`
      assert(
        markdown.includes(`[Registry JSON](${registryItemUrl(item)})`) &&
          body.includes(`href="${registryItemUrl(item)}"`),
        `Missing registry source link on ${path}`
      )
      assert(
        markdown.includes(command) && body.includes(command),
        `Missing install command on ${path}`
      )
    }
  }
}
// An incoming link from another orphan is insufficient. Follow the public
// HTML from the home page, including links in collapsed component lists.
const reachable = new Set(["/"])
for (const path of reachable) {
  for (const target of links.get(path) ?? []) {
    if (links.has(target)) reachable.add(target)
  }
}
for (const path of paths)
  assert(reachable.has(path), `No path from the home page to ${path}`)
for (const file of readdirSync("out/variation-preview")) {
  if (
    !file.endsWith(".html") ||
    paths.includes("/variation-preview/" + file.slice(0, -5))
  )
    continue
  assert(
    /name="robots"[^>]*noindex/.test(read("variation-preview/" + file)),
    `Demo indexed: ${file}`
  )
}
const skill = JSON.parse(read(".well-known/agent-skills/index.json")).skills[0]
assert.equal(
  skill.digest,
  "sha256:" + createHash("sha256").update(read(skill.url)).digest("hex")
)
console.log(
  `[discovery] Checked ${paths.length} canonical pages and ${guides.length + variations.length} Markdown alternates.`
)
