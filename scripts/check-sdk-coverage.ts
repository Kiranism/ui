// Use the installed SDK's React catalog so an upgrade exposes new gaps in CI.
import { strict as assert } from "node:assert"
import { existsSync, readFileSync, readdirSync } from "node:fs"
import { dirname, join } from "node:path"
import ts from "typescript"
import catalog from "../content/docs/components/meta.json"
import { exampleFiles } from "../registry/__index__"

const aliases: Record<string, string> = {
  "navigation-menu": "navigation",
  "otp-input": "otp-field",
  "hover-card": "preview-card",
  radio: "radio-group",
}

const read = (path: string) => readFileSync(path, "utf8")
function importsPrimitive(
  path: string,
  target: string,
  seen = new Set<string>()
): boolean {
  if (seen.has(path)) return false
  seen.add(path)
  return ts
    .preProcessFile(read(path), true, true)
    .importedFiles.some(({ fileName }) => {
      if (fileName === target) return true
      const local = fileName.startsWith("@/")
        ? fileName.slice(2)
        : fileName.startsWith(".")
          ? join(dirname(path), fileName)
          : null
      if (!local) return false
      const next = [".tsx", ".ts", "/index.ts", "/index.tsx"]
        .map((ext) => local + ext)
        .find((file) => existsSync(file))
      return next !== undefined && importsPrimitive(next, target, seen)
    })
}
for (const slug of catalog.pages) {
  const guide = read("content/docs/components/" + slug + ".mdx")
  const item = guide.match(/<ComponentInstallation name="([^"]+)"/)?.[1]
  assert(
    item &&
      guide
        .split("## Try with a coding agent")[1]
        ?.includes(`@kiranism/${item}`),
    "Missing installable prompt for " + slug
  )
  assert(
    guide.includes("## Keyboard and accessibility"),
    "Missing accessibility notes for " + slug
  )
}
const entries = readdirSync(
  "node_modules/@ui-sdk/react/docs/components"
).filter((file) => file.endsWith(".md"))
assert(entries.length, "Missing the UI SDK React documentation")
for (const file of entries) {
  const sdk = file.slice(0, -3)
  const slug = aliases[sdk] ?? sdk
  assert(catalog.pages.includes(slug), "Missing guide for " + sdk)
  const mdx = read("content/docs/components/" + slug + ".mdx")
  const lead = mdx.match(/<ComponentPreview name="([^"]+)"/)?.[1]
  assert(
    lead && exampleFiles[lead] && !exampleFiles[lead].pro,
    "Missing public preview for " + sdk
  )
  assert(
    importsPrimitive(exampleFiles[lead].path, "@ui-sdk/react/" + sdk),
    lead + " must use the " + sdk + " primitive"
  )
}
console.log(
  "[coverage] Checked guides and lead imports for " +
    entries.length +
    " UI SDK React components."
)
