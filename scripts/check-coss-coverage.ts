import { readFileSync } from "node:fs"

import {
  resolveRegistryDependency,
  rewriteRegistryImports,
} from "../lib/registry-imports"
import { siteConfig } from "../lib/site"
import coverage from "../registry/coss-coverage.json"
import registry from "../registry.json"

const upstream = new Set(
  Object.entries(coverage.particles).flatMap(([family, numbers]) =>
    numbers.map((number) => `p-${family}-${number}`)
  )
)
const items = new Map(registry.items.map((item) => [item.name, item]))
const verified = new Set<string>()

for (const [particle, name] of Object.entries(coverage.implementations)) {
  if (!upstream.has(particle)) {
    throw new Error(`Unknown coss particle: ${particle}`)
  }

  const item = items.get(name)
  if (!item?.files?.length) {
    throw new Error(
      `${particle} maps to a missing or empty registry item: ${name}`
    )
  }

  verified.add(particle)
}

console.log(`coss UI particles: ${verified.size}/${upstream.size} mapped`)

if (process.argv.includes("--complete") && verified.size !== upstream.size) {
  const missing = [...upstream].filter((particle) => !verified.has(particle))
  throw new Error(`Missing coss particle coverage: ${missing.join(", ")}`)
}

if (process.argv.includes("--built")) {
  const mappedNames = new Set(Object.values(coverage.implementations))
  for (const name of mappedNames) {
    const item = items.get(name)!
    const manifest: {
      name: string
      type: string
      files?: { path: string; content?: string }[]
      registryDependencies?: string[]
    } = JSON.parse(readFileSync(`public/r/${name}.json`, "utf8"))
    if (manifest.name !== name || manifest.type !== item.type) {
      throw new Error(`Unexpected registry payload for ${name}`)
    }

    if (manifest.files?.length !== item.files!.length) {
      throw new Error(`Missing registry files for ${name}`)
    }
    for (const file of item.files!) {
      const source = rewriteRegistryImports(readFileSync(file.path, "utf8"))
      if (
        manifest.files.find((entry) => entry.path === file.path)?.content !==
        source
      ) {
        throw new Error(`Stale registry payload for ${file.path}`)
      }
    }

    const dependencies = (item.registryDependencies ?? [])
      .map((dependency) =>
        resolveRegistryDependency(dependency, siteConfig.url)
      )
      .sort()
    if (
      JSON.stringify([...(manifest.registryDependencies ?? [])].sort()) !==
      JSON.stringify(dependencies)
    ) {
      throw new Error(`Stale registry dependencies for ${name}`)
    }
  }
  console.log(`Verified ${mappedNames.size} built registry items`)
}

if (process.argv.includes("--remaining")) {
  for (const [family, numbers] of Object.entries(coverage.particles)) {
    const missing = numbers.filter(
      (number) => !verified.has(`p-${family}-${number}`)
    )
    if (missing.length) console.log(`${family}: ${missing.join(", ")}`)
  }
}
