// Shared by the docs (displayed code) and the registry post-build step
// (published JSON), so both show exactly what users end up with.

/** Registry items reference each other as `@kiranism/<name>` in registry.json. */
export const REGISTRY_NAMESPACE = "@kiranism/"
/**
 * Pro items stay namespaced (`@kiranism-pro/<name>`) when published, so the
 * buyer's CLI fetches them through their configured registry with the token.
 */
export const PRO_REGISTRY_NAMESPACE = "@kiranism-pro/"

const importPattern =
  /^(?:import|export)\b[\w\s{},*$]*?\bfrom\s+["']([^"']+)["']|^import\s+["']([^"']+)["']|\bimport\(\s*["']([^"']+)["']\s*\)/gm

export function sourceImports(code: string) {
  return Array.from(
    code.matchAll(importPattern),
    ([statement, from, sideEffect, dynamic]) => ({
      statement,
      specifier: from ?? sideEffect ?? dynamic,
    })
  )
}

export function packageName(specifier: string) {
  const parts = specifier.split("/")
  return specifier.startsWith("@") ? parts.slice(0, 2).join("/") : parts[0]
}

export function rewriteRegistryImports(code: string) {
  return (
    code
      .replaceAll("@/registry/lib/", "@/lib/")
      .replaceAll("@/registry/components/", "@/components/")
      .replaceAll("@/registry/hooks/", "@/hooks/")
      .replace(/@\/registry\/blocks\/[^/"']+\//g, "@/components/")
      // Pro blocks keep their folder: components/data-grid/...
      .replace(/@\/registry\/pro\/([^/"']+)\//g, "@/components/$1/")
  )
}

/** `@kiranism/notification-card` -> `https://.../r/notification-card.json` */
export function resolveRegistryDependency(dependency: string, origin: string) {
  return dependency.startsWith(REGISTRY_NAMESPACE)
    ? `${origin}/r/${dependency.slice(REGISTRY_NAMESPACE.length)}.json`
    : dependency
}
