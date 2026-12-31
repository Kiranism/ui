import { afterEach, expect, test, vi } from "vitest"
import {
  beginSearch,
  reportSearch,
  selectSearchResult,
  observeUsage,
  setAnalyticsConsent,
  trackPage,
  usage,
} from "./usage"

afterEach(() => {
  setAnalyticsConsent(false)
  delete window.clarity
  document.body.replaceChildren()
  history.replaceState(null, "", "/")
})

test("no usage before opt-in or after withdrawal", () => {
  const send = vi.fn()
  window.clarity = send
  usage("agent_run")
  expect(send).not.toHaveBeenCalled()
  setAnalyticsConsent(true)
  expect(send).toHaveBeenCalledWith("consentv2", {
    analytics_Storage: "granted",
    ad_Storage: "denied",
  })
  usage("agent_success", { action: "setValue" })
  expect(send).toHaveBeenCalledWith(
    "set",
    "agent_action",
    "setValue:agent_success"
  )
  setAnalyticsConsent(false)
  send.mockClear()
  usage("agent_open")
  expect(send).not.toHaveBeenCalled()
})

test.each([
  ["install", "data-copied", 'data-copy-kind="install" data-manager="bun"'],
  ["source", "data-checked", 'aria-live="polite"'],
])(
  "separates %s clicks from confirmed clipboard writes",
  async (kind, attribute, selector) => {
    history.replaceState(null, "", "/variation-preview/input-basic?q=sentinel")
    const send = vi.fn()
    window.clarity = send
    setAnalyticsConsent(true)
    const cleanup = observeUsage()
    try {
      trackPage()
      document.body.innerHTML = `<figure class="shiki" data-copy-kind="${kind}" data-manager="bun"><button ${selector}><span>sentinel</span></button></figure>`
      const button = document.querySelector("button")!
      button.querySelector("span")!.click()
      expect(send).toHaveBeenCalledWith("event", "copy_click")
      expect(send).not.toHaveBeenCalledWith("event", `copy_${kind}`)
      button.setAttribute(attribute, "true")
      await Promise.resolve()
      button.click()
      await Promise.resolve()
      expect(send).toHaveBeenCalledWith(
        "set",
        "item_event",
        `input-basic:copy_${kind}`
      )
      expect(send).toHaveBeenCalledWith(
        "set",
        "manager_event",
        `bun:copy_${kind}`
      )
      expect(
        send.mock.calls.filter(
          ([key, value]) => key === "event" && value === `copy_${kind}`
        )
      ).toHaveLength(1)
      expect(JSON.stringify(send.mock.calls)).not.toContain("sentinel")
    } finally {
      cleanup()
    }
  }
)

test("blocked analytics cannot interrupt a demo", () => {
  window.clarity = () => {
    throw Error("blocked")
  }
  setAnalyticsConsent(true)
  expect(() => usage("agent_run", { action: "setValue" })).not.toThrow()
})

test.each([
  [
    "/variations",
    "/variation-preview/input-basic",
    "gallery>variation",
    "input",
    "input-basic",
  ],
  [
    "/",
    "/docs/components/button",
    "home>component",
    "button",
    "button-primary",
  ],
])(
  "attributes confirmed copies on %s to the correct family and registry item",
  async (from, to, path, family, item) => {
    const send = vi.fn()
    window.clarity = send
    setAnalyticsConsent(true)
    const cleanup = observeUsage()
    try {
      history.replaceState(null, "", from + "?q=private-search")
      trackPage()
      history.replaceState(null, "", to)
      trackPage()
      expect(send).toHaveBeenCalledWith("set", "view_path", path)
      document.body.innerHTML = `<main ${to.startsWith("/variation") ? 'data-component-family="input"' : ""}><div data-registry-item="${item}"><button data-copy-kind="install">Copy</button></div></main>`
      const button = document.querySelector("button")!
      button.click()
      expect(send).not.toHaveBeenCalledWith("set", "copied_component", family)
      history.replaceState(null, "", "/docs/components/dialog")
      trackPage()
      button.setAttribute("data-copied", "true")
      await Promise.resolve()
      expect(send).toHaveBeenCalledWith("set", "copied_component", family)
      expect(send).toHaveBeenCalledWith("set", "copied_item", item)
      expect(send).toHaveBeenCalledWith(
        "set",
        "component_copy",
        family + ":install"
      )
      expect(send).toHaveBeenCalledWith("set", "item_copy", item + ":install")
      expect(send).toHaveBeenCalledWith("set", "copy_path", path)
      expect(JSON.stringify(send.mock.calls)).not.toContain("private-search")
    } finally {
      cleanup()
    }
  }
)

test("search telemetry reports only catalog names and settled empty results", () => {
  const send = vi.fn()
  window.clarity = send
  beginSearch("gallery", "button")
  setAnalyticsConsent(true)
  reportSearch("gallery", true)
  beginSearch("docs", "  Date Picker  ")
  reportSearch("docs", true)
  reportSearch("docs", true)
  beginSearch("gallery", "privateSentinel")
  reportSearch("gallery", false)
  reportSearch("gallery", false)
  beginSearch("docs", " ")
  reportSearch("docs", false)
  expect(send.mock.calls.filter(([key]) => key === "event")).toEqual([
    ["event", "component_searched"],
    ["event", "search_no_results"],
  ])
  expect(send).toHaveBeenCalledWith("set", "component_searched", "date-picker")
  expect(JSON.stringify(send.mock.calls)).not.toContain("privateSentinel")
  expect(JSON.stringify(send.mock.calls)).not.toContain("Date Picker")
})

test.each(["docs", "gallery"] as const)(
  "credits only the first successful matching %s copy",
  async (source) => {
    const send = vi.fn()
    window.clarity = send
    setAnalyticsConsent(true)
    const cleanup = observeUsage()
    try {
      const target =
        source === "docs"
          ? "/docs/components/input"
          : "/variation-preview/input-basic"
      beginSearch(source, "Input")
      if (source === "gallery") reportSearch(source, true)
      selectSearchResult(source, target + "#installation", "input")
      history.replaceState(null, "", target)
      trackPage()
      document.body.innerHTML =
        '<main data-component-family="input"><button data-copy-kind="snapshot"></button><button data-copy-kind="install"></button><button data-copy-kind="source"></button></main>'
      const [snapshot, install, code] = document.querySelectorAll("button")
      snapshot.click()
      snapshot.setAttribute("data-copied", "true")
      install.click()
      await Promise.resolve()
      expect(send).not.toHaveBeenCalledWith("event", "search_to_copy")
      install.setAttribute("data-copied", "true")
      await Promise.resolve()
      code.click()
      code.setAttribute("data-copied", "true")
      await Promise.resolve()
      for (const event of [
        "component_searched",
        "search_result_selected",
        "search_to_copy",
      ]) {
        expect(send).toHaveBeenCalledWith(
          "set",
          "search_event",
          source + ":input:" + event
        )
        expect(
          send.mock.calls.filter(
            ([key, value]) => key === "event" && value === event
          )
        ).toHaveLength(1)
      }
    } finally {
      cleanup()
    }
  }
)

test("a new search, unrelated navigation or withdrawn consent cancels copy attribution", async () => {
  const send = vi.fn()
  window.clarity = send
  setAnalyticsConsent(true)
  const cleanup = observeUsage()
  const target = "/docs/components/button"
  try {
    for (const cancel of ["query", "navigation", "consent"]) {
      beginSearch("docs", "but")
      selectSearchResult("docs", target)
      if (cancel === "query") beginSearch("docs", "privateSentinel")
      if (cancel === "navigation") {
        history.replaceState(null, "", "/docs/components/dialog")
        trackPage()
      }
      if (cancel === "consent") {
        setAnalyticsConsent(false)
        setAnalyticsConsent(true)
      }
      history.replaceState(null, "", target)
      trackPage()
      document.body.innerHTML = '<button data-copy-kind="install"></button>'
      const button = document.querySelector("button")!
      button.click()
      button.setAttribute("data-copied", "true")
      await Promise.resolve()
    }
    expect(send).toHaveBeenCalledWith("event", "copy_install")
    expect(send).not.toHaveBeenCalledWith("event", "search_to_copy")
    expect(send).not.toHaveBeenCalledWith("event", "component_searched")
  } finally {
    cleanup()
  }
})
