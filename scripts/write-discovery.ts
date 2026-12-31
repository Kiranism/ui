// Build Markdown from the same public docs and example sources as the website.
// Never enumerate registry source folders, which can also hold unpublished work.
import { strict as assert } from "node:assert"
import { createHash } from "node:crypto"
import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { parse } from "yaml"

import catalog from "../content/docs/components/meta.json"
import { absolute } from "../lib/discovery"
import { getManualInstallation } from "../lib/manual-installation"
import {
  getRegistryItem,
  getTargetPath,
  readRegistrySource,
} from "../lib/registry"
import { registryItemUrl } from "../lib/site"
import { exampleFiles, variations } from "../registry/__index__"

function write(path: string, text: string) {
  const file = join("public", path)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, text)
}

function frontmatter(file: string) {
  const raw = readFileSync(file, "utf8")
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/)
  assert(match, `Missing frontmatter in ${file}`)
  return { body: raw.slice(match[0].length), data: parse(match[1]) }
}

function code(lang: string, text: string) {
  const fence = text.includes("```") ? "````" : "```"
  return [fence + lang, text, fence].join("\n")
}

function install(name: string) {
  const item = getRegistryItem(name)
  assert(item.type !== "registry:block" && !exampleFiles[name]?.pro)
  const link = registryItemUrl(name)
  return [
    `Use a [shadcn project with the UI SDK base](${absolute("/docs/installation.md")}).`,
    code("bash", `npx shadcn@latest add ${link}`),
    `[Registry JSON](${link}) · Default paths: ${item.files.map((file) => getTargetPath(file)).join(", ")}`,
  ].join("\n\n")
}

async function example(name: string) {
  const file = exampleFiles[name]
  assert(file && !file.pro, `Invalid public example ${name}`)
  return code("tsx", await readRegistrySource(file.path))
}

const index = [
  "# kiranism/ui",
  "> React components and variations for the shadcn UI SDK base, styled with Tailwind CSS. Each guide lists the exact registry name and install URL.",
  "## Getting started",
  `- [Registry manifest](${absolute("/r/registry.json")}): All public items and dependencies.\n- [Combined docs](${absolute("/llms-full.txt")}): Component guides and variation links.\n- [Agent skill](${absolute("/.well-known/agent-skills/kiranism-ui/SKILL.md")}): Find and install an example.`,
]
const full = ["# kiranism/ui documentation"]
const pages = [
  "index",
  "installation",
  "agents",
  ...catalog.pages.map((id) => `components/${id}`),
]
for (const slug of pages) {
  const {
    body,
    data: { title, description },
  } = frontmatter(`content/docs/${slug}.mdx`)
  const path = slug === "index" ? "/docs" : `/docs/${slug}`
  const family = slug.startsWith("components/") ? slug.slice(11) : undefined
  if (slug === pages[3]) index.push("## React components")
  index.push(`- [${title}](${absolute(path + ".md")}): ${description}`)
  const items = variations.filter((v) => v.component === family)
  const links = items.map(
    (v) =>
      `- [${v.title}](${absolute("/variation-preview/" + v.name + ".md")}): ${v.description}`
  )
  const header = `# ${title}\n\n${description}\n\n[Open in kiranism/ui](${absolute(path)})`
  let text = body
    .replace(/<Cards>[\s\S]*?<\/Cards>/g, (block) =>
      Array.from(
        block.matchAll(/<Card title="([^"]+)" href="([^"]+)"/g),
        (m) => `- [${m[1]}](${m[2]})`
      ).join("\n")
    )
    .replace(
      /<PackageManagerCommand (kind="add" )?command="([^"]+)" \/>/g,
      (_, add, command) =>
        code("bash", `${add ? "npm install" : "npx"} ${command}`)
    )
    .replace(/\]\(\/(?!\/)([^)]+)\)/g, (_, url) => `](${absolute("/" + url)})`)
    .replace(/^(##+ .+) \[#[\w-]+\]$/gm, "$1")
  if (family) {
    const demo = body.match(/<ComponentPreview name="([^"]+)" \/>/)
    const command = body.match(
      /<ComponentInstallation name="([^"]+)"(?: example="([^"]+)")? \/>/
    )
    assert(demo && command, `Missing public installation for ${slug}`)
    const name = command[1]
    const snippet = await example(demo[1])
    const manual = await getManualInstallation(name, command[2])
    const instructions = [
      install(name),
      `For manual installation, use the [file-by-file instructions](${absolute(path)}#installation).`,
    ]
    if (manual.packages.length)
      instructions.push(
        code("bash", "npm install " + manual.packages.join(" "))
      )
    text = text
      .replace(demo[0], () => `## Basic example\n\n${snippet}`)
      .replace(command[0], () => instructions.join("\n\n"))
      .replace(/<Variations component="[^"]+" \/>/, () => links.join("\n"))
  }
  assert(
    !/<(ComponentPreview|ComponentInstallation|Variations |PackageManagerCommand|Cards>)/.test(
      text
    ),
    `Unsupported MDX in ${slug}`
  )
  const markdown = `${header}\n\n${text.trim()}\n`
  write(path + ".md", markdown)
  full.push(markdown)
  for (const v of items) {
    const detail = `/variation-preview/${v.name}`
    const parts = [
      `# ${v.title}`,
      v.description,
      `[Live preview and Agent View](${absolute(detail)}) · [React ${title} guide](${absolute(path + ".md")})`,
      "## Installation",
      install(v.name),
      `[Manual installation and dependency source](${absolute(detail)}#installation)`,
      "## React source",
      await example(v.name),
    ]
    write(detail + ".md", parts.join("\n\n") + "\n")
  }
}

const skill = readFileSync("skills/kiranism-ui/SKILL.md", "utf8")
const { name, description } = frontmatter("skills/kiranism-ui/SKILL.md").data
const url = `/.well-known/agent-skills/${name}/SKILL.md`
const digest = "sha256:" + createHash("sha256").update(skill).digest("hex")
write(url, skill)
write(
  "/.well-known/agent-skills/index.json",
  JSON.stringify(
    {
      $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
      skills: [{ name, description, type: "skill-md", url, digest }],
    },
    null,
    2
  ) + "\n"
)
write("/llms.txt", index.join("\n\n") + "\n")
write("/llms-full.txt", full.join("\n\n---\n\n"))
console.log(
  `[discovery] ${pages.length} guides, ${variations.length} examples and ${name} skill`
)
