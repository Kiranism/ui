import { readFile } from "node:fs/promises"
import path from "node:path"

import { dependencies } from "@/package.json"
import { exampleFiles } from "@/registry/__index__"
import {
  getRegistryItem,
  getTargetPath,
  readRegistryFile,
  registryItems,
} from "@/lib/registry"
import {
  packageName,
  rewriteRegistryImports,
  sourceImports,
} from "@/lib/registry-imports"

type SourceFile = { path: string; target: string }

const publicFiles = new Map(
  registryItems.flatMap((item) =>
    item.files.map(
      (file) =>
        [file.path, { path: file.path, target: getTargetPath(file) }] as const
    )
  )
)

function readInstallSource(file: string) {
  if (file === "lib/utils.ts")
    return readFile(path.join(process.cwd(), "lib/utils.ts"), "utf8")
  if (file === "hooks/use-mobile.ts")
    return readFile(path.join(process.cwd(), "hooks/use-mobile.ts"), "utf8")
  if (file.startsWith("components/ui/")) {
    const relative = file.slice("components/ui/".length)
    return readFile(path.join(process.cwd(), "components/ui", relative), "utf8")
  }
  return readRegistryFile(file)
}

function findLocalSource(specifier: string, importer: SourceFile): SourceFile {
  const source = specifier.startsWith("@/")
    ? path.posix.normalize(specifier.slice(2))
    : path.posix.join(path.posix.dirname(importer.path), specifier)
  const candidates = path.posix.extname(source)
    ? [source]
    : [
        `${source}.tsx`,
        `${source}.ts`,
        `${source}/index.tsx`,
        `${source}/index.ts`,
      ]

  for (const candidate of candidates) {
    const file = publicFiles.get(candidate)
    if (file) return file
    if (
      /^components\/ui\/[\w-]+\.tsx$/.test(candidate) ||
      candidate === "lib/utils.ts" ||
      candidate === "hooks/use-mobile.ts"
    ) {
      return { path: candidate, target: candidate }
    }
  }

  throw new Error(
    `[manual installation] ${importer.path} imports unavailable source ${specifier}`
  )
}

export async function getManualInstallation(name: string, example = name) {
  const item = getRegistryItem(name)
  const preview = exampleFiles[example]
  if (example !== name && !preview)
    throw new Error(`[manual installation] Unknown example ${example}`)
  if (preview?.pro)
    throw new Error(`[manual installation] Private example ${example}`)

  const files: { target: string; code: string }[] = []
  const visited = new Set<string>()
  const targets = new Map<string, string>()
  const packages = new Set<string>()
  const usage: string[] = []

  async function visit(file: SourceFile) {
    if (visited.has(file.path)) return
    visited.add(file.path)
    const otherFile = targets.get(file.target)
    if (otherFile) {
      throw new Error(
        `[manual installation] ${file.target} is shared by ${file.path} and ${otherFile}`
      )
    }
    targets.set(file.target, file.path)

    const code = await readInstallSource(file.path)
    for (const { specifier, statement } of sourceImports(code)) {
      if (specifier.startsWith("@/") || specifier.startsWith(".")) {
        await visit(findLocalSource(specifier, file))
        if (file.path === preview?.path && statement.startsWith("import ")) {
          usage.push(rewriteRegistryImports(statement))
        }
      } else if (!/^(react|react-dom|next)(\/|$)/.test(specifier)) {
        packages.add(packageName(specifier))
      }
    }

    files.push({
      target: file.target,
      code: rewriteRegistryImports(code).trimEnd(),
    })
  }

  for (const file of item.files) {
    await visit({ path: file.path, target: getTargetPath(file) })
  }
  if (preview && !visited.has(preview.path)) {
    await visit(
      publicFiles.get(preview.path) ?? {
        path: preview.path,
        target: `components/${path.posix.basename(preview.path)}`,
      }
    )
  }

  if (packages.has("@ui-sdk/react")) packages.add("@ui-sdk/core")
  const versions: Record<string, string> = dependencies
  const installPackages = [...packages]
    .sort()
    .map((dependency) =>
      /^@(ui-sdk|tiptap)\//.test(dependency) && versions[dependency]
        ? `${dependency}@${versions[dependency]}`
        : dependency
    )

  return { files, packages: installPackages, usage: usage.join("\n") }
}
