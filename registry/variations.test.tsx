// The checks every variation gets, without writing a test for it: each one in
// registry/variations/ renders, logs no errors, gives every UI SDK control a
// name, and is documented. A variation's own behaviour goes in a test beside
// it, `registry/variations/<component>/<name>.test.tsx`; start from
// registry/variations/variation.test-template.tsx.
import { existsSync, readFileSync } from "node:fs"
import path from "node:path"
import { act, render } from "@testing-library/react"
import { settle } from "@ui-sdk/core/testing"
import { createAgent } from "@ui-sdk/react/agent"
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest"

import { examples, variations } from "@/registry/__index__"

// One bridge per file: it remembers components earlier tests removed.
const agent = createAgent()

const root = process.cwd()

let errors: string[] = []
beforeEach(() => {
  errors = []
  vi.spyOn(console, "error").mockImplementation((...args: unknown[]) => {
    errors.push(args.map(String).join(" "))
  })
})
afterEach(() => vi.restoreAllMocks())

describe.each(variations.map((item) => [item.name, item] as const))(
  "%s",
  (name, item) => {
    test("renders without errors, and every control has a name", async () => {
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

      const unnamed = agent
        .snapshot()
        // Controls: what an agent can act on or read a value from. Display
        // parts (an avatar) and the bridge's `closed` summary have neither.
        .filter(
          (entry) =>
            !before.has(entry.ref) &&
            !entry.offPage &&
            !entry.label &&
            (entry.actions.length > 0 || "value" in entry)
        )
        .map((entry) => `${entry.component} ${entry.ref}`)
      expect(unnamed, "controls without an accessible name").toEqual([])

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
