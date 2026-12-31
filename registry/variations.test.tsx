// The checks every variation gets, without writing a test for it: each one in
// registry/variations/ renders, logs no errors, gives every UI SDK control a
// name, and is documented. A variation's own behaviour goes in a test beside
// it, `registry/variations/<component>/<name>.test.tsx`; start from
// registry/variations/variation.test-template.tsx.
import { existsSync, readFileSync } from "node:fs"
import path from "node:path"
import { act, render, waitFor } from "@testing-library/react"
import { settle } from "@ui-sdk/core/testing"
import { createAgent } from "@ui-sdk/react/agent"
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest"

import { variationAction } from "@/test/variation-action"
import { examples, variations } from "@/registry/__index__"

// One bridge per file: it remembers components earlier tests removed.
const agent = createAgent()

const root = process.cwd()

let errors: string[] = []
// jsdom has neither a printer nor document navigation. Keep the bridge
// calls real and intercept just the browser effects at the document edge.
function keepPreviewLocal(event: MouseEvent) {
  if (event.target instanceof Element && event.target.closest("a[href]"))
    event.preventDefault()
}
beforeEach(() => {
  document.addEventListener("click", keepPreviewLocal)
  vi.spyOn(window, "print").mockImplementation(() => {})
  errors = []
  vi.spyOn(console, "error").mockImplementation((...args: unknown[]) => {
    errors.push(args.map(String).join(" "))
  })
})
afterEach(() => {
  document.removeEventListener("click", keepPreviewLocal)
  vi.restoreAllMocks()
})

describe.each(variations.map((item) => [item.name, item] as const))(
  "%s",
  (name, item) => {
    test("renders named controls and accepts an advertised agent action", async () => {
      const load = examples[name]
      expect(
        load,
        "missing from the index: run `bun run registry:index`"
      ).toBeDefined()
      const { default: Variation } = await load!()

      // The bridge outlives earlier tests; only look at what this one made.
      const before = new Set(agent.snapshot().map((entry) => entry.ref))
      const { container, unmount } = render(<Variation />)
      await act(settle)

      expect(container.childElementCount, "renders nothing").toBeGreaterThan(0)
      expect(errors, "logged errors").toEqual([])

      // Agent View sends these entries across an iframe with postMessage.
      // A React component in an option value can otherwise block every update.
      const live = agent
        .snapshot()
        .filter((entry) => !before.has(entry.ref) && !entry.offPage)
      expect(() => structuredClone(live)).not.toThrow()
      for (const control of live) {
        expect(new Set(control.actions).size).toBe(control.actions.length)
        if (control.disabled) expect(control.actions).toHaveLength(0)
      }
      const unnamed = live
        // Controls: what an agent can act on or read a value from. Display
        // parts (an avatar) and the bridge's `closed` summary have neither.
        .filter(
          (entry) =>
            !entry.label && (entry.actions.length > 0 || "value" in entry)
        )
        .map((entry) => `${entry.component} ${entry.ref}`)
      expect(unnamed, "controls without an accessible name").toEqual([])

      const control = live.find((c) => c.actions.length && !c.pending)
      if (control) {
        const step = variationAction(control, name)
        expect(control.actions).toContain(step.action)
        // waitFor lets React commit controlled changes before the SDK reads
        // them back. Wrapping the promise in act batches them past that read.
        const result = await waitFor(() => agent.act({ steps: [step] }), {
          timeout: 4000,
        })
        expect(
          result.ok,
          control.component + "." + step.action + " " + result.error?.message
        ).toBe(true)
        await act(settle)
        expect(errors, "errors after action").toEqual([])
        expect(() => structuredClone(agent.snapshot())).not.toThrow()
      }
      unmount()
    })

    test("is documented and described", () => {
      const docs = path.join(
        root,
        `content/docs/components/${item.component}.mdx`
      )
      expect(existsSync(docs), `no docs page for "${item.component}"`).toBe(
        true
      )
      expect(readFileSync(docs, "utf8")).toContain(
        `<Variations component="${item.component}"`
      )

      expect(item.title, "title in sentence case, no full stop").toMatch(
        /^[A-Z0-9][^.]*$/
      )
      expect(item.description, "needs a @description").toBeTruthy()
      for (const tag of item.tags) {
        expect(tag, "tags are lower-case-kebab").toMatch(
          /^[a-z0-9]+(-[a-z0-9]+)*$/
        )
      }
    })
  }
)
