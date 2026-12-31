// Run after build:pages. Serve only exported files to an isolated browser,
// never the live site. Nothing typed into a preview leaves this process.
import assert from "node:assert/strict"
import { readFileSync, writeFileSync, existsSync } from "node:fs"
import { join, resolve, sep } from "node:path"
import { chromium } from "playwright"
import { Tiktoken } from "js-tiktoken/lite"
import ranks from "js-tiktoken/ranks/o200k_base"

const out = resolve(process.env.EXPORT_DIR || "out")
const origin = "https://benchmark.invalid"
const codec = new Tiktoken(ranks)
const tokens = (text) => codec.encode(text, [], []).length
const all = JSON.parse(readFileSync("registry.json", "utf8"))
  .items.filter((item) => item.categories?.includes("variation"))
  .map((item) => item.name)
const scenarios = {
  "input-basic": ["input", "setValue", "Orion"],
  "switch-basic": ["switch", "setChecked", true],
  "checkbox-basic": ["checkbox", "setChecked", true],
}
const names = process.argv.includes("--all") ? all : Object.keys(scenarios)
const repeats = Number(process.env.SAMPLES || (names === all ? 1 : 10))
assert(Number.isSafeInteger(repeats) && repeats > 0)
assert(existsSync(join(out, "index.html")), "Run bun run build:pages first")
const results = []
const failures = []
const browser = await chromium.launch()
const version = browser.version()
const cache = new Map()
async function deliver(route) {
  const url = new URL(route.request().url())
  if (url.origin !== origin) return route.abort()
  if (url.pathname === "/")
    return route.fulfill({
      contentType: "text/html",
      body: '<!doctype html><iframe title="Example" width="760" height="560"></iframe>',
    })
  const file = resolve(out, "." + decodeURIComponent(url.pathname))
  if (!file.startsWith(out + sep)) return route.abort()
  if (file.endsWith(".js") || file.endsWith(".css")) {
    if (!cache.has(file)) cache.set(file, readFileSync(file))
    return route.fulfill({
      body: cache.get(file),
      contentType: file.endsWith(".js") ? "application/javascript" : "text/css",
    })
  }
  const path =
    file + (url.pathname.startsWith("/variation-preview/") ? ".html" : "")
  if (!existsSync(path)) return route.fulfill({ status: 404, body: "" })
  return route.fulfill({ path })
}

async function measure(page, name) {
  await page.goto(origin)
  const result = await page.evaluate(
    async ({ name, scenario }) => {
      const iframe = document.querySelector("iframe")
      const channel = "kiranism-agent-preview"
      const request = (type, payload = {}, initial = false) =>
        new Promise((resolve, reject) => {
          function cleanup() {
            clearTimeout(timer)
            window.removeEventListener("message", handle)
          }
          function handle(event) {
            if (
              event.origin !== location.origin ||
              event.source !== iframe.contentWindow ||
              event.data?.channel !== channel ||
              event.data.type !== (type === "action" ? "result" : "snapshot")
            )
              return
            if (type === "action" && event.data.id !== payload.id) return
            cleanup()
            resolve({ response: event.data, ms: performance.now() - start })
          }
          const timer = setTimeout(() => {
            cleanup()
            reject(new Error("Timed out waiting for " + type))
          }, 20000)
          window.addEventListener("message", handle)
          const start = performance.now()
          if (initial)
            iframe.src = "/variation-preview/" + name + "?inline=1&agent=1"
          else
            iframe.contentWindow.postMessage(
              { channel, type, ...payload },
              location.origin
            )
        })
      await request("snapshot", {}, true)
      await new Promise((done) =>
        requestAnimationFrame(() => requestAnimationFrame(done))
      )
      const {
        response: { components },
        ms,
      } = await request("snapshot")
      const main = iframe.contentDocument.querySelector("main")
      if (!main || main.querySelector("h1"))
        throw new Error("Expected an isolated preview")
      const html = main.outerHTML
      const live = components.filter(
        (item) => !item.offPage && !["closed", "more"].includes(item.component)
      )
      if (live.some((c) => c.actions.length && !c.label))
        throw new Error("Unnamed actionable control")
      const actionable = live.filter((c) => c.actions.length)
      const data = {
        ms,
        html,
        json: JSON.stringify(components),
        controls: live.length,
        actions: actionable.reduce((n, c) => n + c.actions.length, 0),
      }
      if (!scenario) return data
      const [kind, action, value] = scenario
      const control = actionable.find(
        (c) => c.component === kind && c.actions.includes(action)
      )
      if (!control) throw new Error("Missing " + kind + "." + action)
      const { response, ms: actionMs } = await request("action", {
        id: 1,
        confirmed: false,
        step: { ref: control.ref, action, args: [value] },
      })
      if (response.error || !JSON.parse(response.trace.response).ok)
        throw new Error(response.error || "Action rejected")
      const updated = (await request("snapshot")).response.components.find(
        (c) => c.ref === control.ref
      )
      const dom =
        kind === "input"
          ? main.querySelector("input").value
          : main
              .querySelector('[role="' + kind + '"]')
              ?.getAttribute("aria-checked")
      if (
        String(dom) !== String(value) ||
        updated?.[kind === "input" ? "value" : "checked"] !== value
      )
        throw new Error(
          "Unexpected state after " +
            action +
            " in " +
            kind +
            ": " +
            "DOM and bridge must both match the requested value"
        )
      return { ...data, actionMs }
    },
    { name, scenario: scenarios[name] }
  )
  const { html, json, ...metrics } = result
  return {
    name,
    ...metrics,
    htmlTokens: tokens(html),
    snapshotTokens: tokens(json),
  }
}
async function run(name) {
  const context = await browser.newContext({ serviceWorkers: "block" })
  try {
    await context.route("**/*", deliver)
    const page = await context.newPage()
    const errors = []
    page.on("pageerror", (e) => errors.push(e.message))
    const row = await measure(page, name)
    assert.deepEqual(errors, [])
    results.push(row)
  } catch (e) {
    failures.push({ name, error: e.message })
    console.error(name, e.message.slice(0, 280))
  } finally {
    await context.close()
  }
}
try {
  // Run serially for comparable latency samples. Catalog checks can run concurrently.
  const queue = Array.from({ length: repeats }, () => names).flat()
  let completed = 0
  await Promise.all(
    Array.from({ length: names === all ? 3 : 1 }, async () => {
      while (queue.length) {
        await run(queue.shift())
        if (++completed % 50 === 0) console.log("Checked", completed)
      }
    })
  )
} finally {
  await browser.close()
}
function summarize(rows) {
  const quantile = (key, p) => {
    const a = rows
      .map((row) => row[key])
      .filter(Number.isFinite)
      .sort((a, b) => a - b)
    if (!a.length) return null
    return Number(a[Math.ceil(a.length * p) - 1].toFixed(2))
  }
  return {
    samples: rows.length,
    htmlTokens: quantile("htmlTokens", 0.5),
    snapshotTokens: quantile("snapshotTokens", 0.5),
    snapshotMedianMs: quantile("ms", 0.5),
    snapshotP95Ms: quantile("ms", 0.95),
    actionMedianMs: quantile("actionMs", 0.5),
    actionP95Ms: quantile("actionMs", 0.95),
  }
}
const summary = Object.fromEntries(
  Object.keys(scenarios).map((name) => [
    name,
    summarize(results.filter((r) => r.name === name)),
  ])
)
console.log({
  version,
  checked: results.length,
  failed: failures.length,
  actionable: results.filter((r) => r.actions).length,
  summary,
})
if (process.env.REPORT)
  writeFileSync(
    process.env.REPORT,
    JSON.stringify({ version, summary, results, failures }, null, 2)
  )
assert.equal(failures.length, 0, "Agent View checks failed")
