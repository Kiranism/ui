import catalog from "@/content/docs/components/meta.json"
import { siteConfig } from "@/lib/site"

type CopyKind =
  | "install"
  | "dependency"
  | "source"
  | "imports"
  | "snippet"
  | "snapshot"
  | "call"
  | "response"
  | "command"

type UsageEvent =
  | "component_view"
  | "variation_view"
  | "variation_open"
  | "code_open"
  | "manual_open"
  | "cli_open"
  | "source_file_open"
  | "docs_search"
  | "search_result_open"
  | "variation_search"
  | "variation_filter"
  | "github_open"
  | "showcase_open"
  | "starter_open"
  | "package_manager_select"
  | "agent_open"
  | "agent_run"
  | "agent_success"
  | "agent_failure"
  | "agent_timeout"
  | "agent_retry"
  | "dashboard_run"
  | "dashboard_success"
  | "dashboard_failure"
  | "dashboard_stop"
  | "copy_click"
  | "demo_copy_click"
  | `copy_${CopyKind}`

type Tags = {
  item?: string
  manager?: string
  action?: string
  kind?: CopyKind
}

type ClarityCall =
  | ["event", string]
  | ["set", string, string]
  | [
      "consentv2",
      { ad_Storage: "denied"; analytics_Storage: "granted" | "denied" },
    ]

declare global {
  interface Window {
    clarity?: ((...args: ClarityCall) => void) & { q?: ClarityCall[] }
  }
}

let enabled = false
let previousSection = "entry"
let currentPath = "entry"

function send(...args: ClarityCall) {
  // An unavailable or blocked analytics provider must never break the UI.
  try {
    window.clarity?.(...args)
  } catch {}
}

export function setAnalyticsConsent(granted: boolean) {
  if (enabled === granted) return
  enabled = granted
  if (!granted) {
    previousSection = "entry"
    currentPath = "entry"
    search = undefined
    selection = undefined
  }
  if (granted && !window.clarity) {
    const queue: NonNullable<Window["clarity"]> = (...args) => {
      if (queue.q!.length < 250) queue.q!.push(args)
    }
    queue.q = []
    window.clarity = queue
  }
  send("consentv2", {
    analytics_Storage: granted ? "granted" : "denied",
    ad_Storage: "denied",
  })
}

function pageInfo() {
  const match = location.pathname.match(
    /^\/(docs\/components|variation-preview)\/([a-z0-9-]+)\/?$/
  )
  if (match)
    return { item: match[2], component: match[1] === "docs/components" }
}

// Never include a clipboard payload, free-form search text, or agent arguments.
export function usage(event: UsageEvent, tags: Tags = {}) {
  if (!enabled) return
  const item = tags.item ?? pageInfo()?.item
  // Clarity tags apply to a session. Bind item + action so visits to other
  // components in the same session don't get credit for a copy.
  if (item && /^[a-z0-9-]{1,90}$/.test(item)) {
    send("set", "item", item)
    send("set", "item_event", `${item}:${event}`)
  }
  if (tags.manager && /^(npm|pnpm|yarn|bun)$/.test(tags.manager)) {
    send("set", "package_manager", tags.manager)
    send("set", "manager_event", `${tags.manager}:${event}`)
  }
  if (tags.action && /^[a-zA-Z][a-zA-Z0-9]{0,48}$/.test(tags.action)) {
    send("set", "agent_action", `${tags.action}:${event}`)
  }
  if (tags.kind) send("set", "copy_kind", tags.kind)
  send("event", event)
}

type SearchSource = "docs" | "gallery"
const componentNames = new Map(
  catalog.pages.map((name) => [name.replaceAll("-", ""), name])
)
let search:
  | {
      source: SearchSource
      component?: string
      reported: boolean
    }
  | undefined
let selection:
  | {
      source: SearchSource
      component: string
      target: string
    }
  | undefined

// Keep only catalog identifiers, never the query or result text. A new
// search cancels attribution even when the new term isn't in the catalog.
export function beginSearch(source: SearchSource, value: string) {
  if (!enabled) return
  selection = undefined
  const key = value
    .trim()
    .toLowerCase()
    .replace(/[ _-]+/g, "")
  search = key
    ? { source, component: componentNames.get(key), reported: false }
    : undefined
}

function searchEvent(
  source: SearchSource,
  event:
    | "component_searched"
    | "search_result_selected"
    | "search_no_results"
    | "search_to_copy",
  component?: string
) {
  send("set", "search_source", source)
  if (component) send("set", event, component)
  send(
    "set",
    "search_event",
    component ? `${source}:${component}:${event}` : `${source}:${event}`
  )
  send("event", event)
}

export function reportSearch(source: SearchSource, hasResults: boolean) {
  if (!enabled || search?.source !== source || search.reported) return
  search.reported = true
  if (search.component)
    searchEvent(source, "component_searched", search.component)
  if (!hasResults) {
    searchEvent(source, "search_no_results")
    search = undefined
  }
}

export function selectSearchResult(
  source: SearchSource,
  url: string,
  family?: string
) {
  if (!enabled) return
  if (source === "docs") usage("search_result_open")
  if (search?.source !== source) return
  // Keyboard selection can beat the idle timer. Do not count a result
  // from a previous gallery filter while a replacement is still loading.
  if (source === "docs") reportSearch(source, true)
  if (!search.reported) return
  search = undefined
  const target = url.split(/[?#]/, 1)[0].replace(/\/$/, "")
  const component =
    source === "docs"
      ? target.match(/^\/docs\/components\/([a-z0-9-]+)$/)?.[1]
      : family
  if (!component || !catalog.pages.includes(component)) return
  searchEvent(source, "search_result_selected", component)
  selection = { source, component, target }
}

// Only use known sections for internal navigation. The first observed page
// may be where the visitor opted in, so "entry" doesn't imply direct traffic.
function section() {
  const path = location.pathname
  if (path === "/") return "home"
  if (path === "/variations") return "gallery"
  if (path.startsWith("/variation-preview/")) return "variation"
  if (path.startsWith("/docs/components/")) return "component"
  if (path.startsWith("/docs")) return "docs"
  if (path.startsWith("/showcase/")) return "showcase"
  return "other"
}

export function trackPage() {
  if (!enabled) return
  search = undefined
  if (selection && selection.target !== location.pathname.replace(/\/$/, "")) {
    selection = undefined
  }
  const next = section()
  currentPath = `${previousSection}>${next}`
  previousSection = next
  const page = pageInfo()
  if (page) {
    send("set", "view_path", currentPath)
    usage(page.component ? "component_view" : "variation_view")
  }
}

export function observeUsage() {
  const pending = new Map<Element, () => void>()

  function observeCopy(button: HTMLElement) {
    const meta = button.closest<HTMLElement>("[data-copy-kind]")?.dataset
    const kind = (meta?.copyKind ?? "snippet") as CopyKind
    const page = pageInfo()
    const tags = { kind, manager: meta?.manager, item: page?.item }
    // Capture context at click time. Clipboard completion may follow navigation.
    const path = currentPath
    const family = page?.component
      ? page.item
      : button.closest<HTMLElement>("[data-component-family]")?.dataset
          .componentFamily
    const registryItem = button.closest<HTMLElement>("[data-registry-item]")
      ?.dataset.registryItem
    const result =
      selection?.target === location.pathname.replace(/\/$/, "") &&
      selection.component === family
        ? selection
        : undefined
    usage("copy_click", tags)
    // Both libraries expose success only after the clipboard promise resolves.
    // Repeated clicks during an existing success state are attempts only.
    const selector =
      '[data-checked]:not([data-checked="false"]),[data-copied]:not([data-copied="false"])'
    if (button.matches(selector) || pending.has(button)) return
    const observer = new MutationObserver(() => {
      if (!button.matches(selector)) return
      stop()
      if (!enabled) return
      if (kind === "install" || kind === "source") {
        if (result && result === selection) {
          selection = undefined
          searchEvent(result.source, "search_to_copy", result.component)
        }
        send("set", "copy_path", path)
        if (family && /^[a-z0-9-]{1,90}$/.test(family)) {
          send("set", "copied_component", family)
          send("set", "component_copy", `${family}:${kind}`)
        }
        if (registryItem && /^[a-z0-9-]{1,90}$/.test(registryItem)) {
          send("set", "copied_item", registryItem)
          send("set", "item_copy", `${registryItem}:${kind}`)
        }
      }
      usage(`copy_${kind}`, tags)
    })
    function stop() {
      observer.disconnect()
      window.clearTimeout(timer)
      pending.delete(button)
    }
    const timer = window.setTimeout(stop, 10000)
    pending.set(button, stop)
    observer.observe(button, {
      attributes: true,
      attributeFilter: ["data-checked", "data-copied"],
    })
  }

  function click(e: MouseEvent) {
    if (!(e.target instanceof Element)) return
    const el = e.target.closest<HTMLElement>(
      "button, a[href], summary, [role=tab]"
    )
    if (!el) return
    if (
      el.matches(
        'figure.shiki button[aria-live="polite"],button[data-copy-kind]'
      )
    ) {
      observeCopy(el)
    } else if (el.matches('button[aria-label^="Copy"]')) {
      usage("demo_copy_click")
    } else if (
      el.matches("summary") &&
      !el.parentElement?.hasAttribute("open")
    ) {
      if (el.hasAttribute("data-manual")) usage("manual_open")
      if (el.hasAttribute("data-file")) usage("source_file_open")
    } else if (
      el.matches('[role="tab"]') &&
      el.getAttribute("aria-selected") !== "true"
    ) {
      const label = el.textContent?.trim()
      if (label === "Code") usage("code_open")
      if (label === "Manual") usage("manual_open")
      if (label === "CLI") usage("cli_open")
      if (label && /^(npm|pnpm|yarn|bun)$/.test(label))
        usage("package_manager_select", { manager: label })
    } else if (el instanceof HTMLAnchorElement) {
      if (el.href === siteConfig.links.github) usage("github_open")
      if (
        el.href === siteConfig.links.dashboard ||
        el.pathname === "/showcase/overview"
      )
        usage("showcase_open")
      if (el.href === siteConfig.links.starter) usage("starter_open")
      const item = el.pathname.match(/^\/variation-preview\/([a-z0-9-]+)$/)?.[1]
      if (item && el.origin === location.origin) {
        usage("variation_open", { item })
        if (
          location.pathname === "/variations" &&
          !e.ctrlKey &&
          !e.metaKey &&
          !e.shiftKey
        ) {
          selectSearchResult("gallery", el.pathname, el.dataset.componentFamily)
        }
      }
    }
  }
  document.addEventListener("click", click, true)
  return () => {
    document.removeEventListener("click", click, true)
    for (const stop of pending.values()) stop()
  }
}
