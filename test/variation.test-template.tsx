// Template for a variation's own test. Every variation already gets the
// checks in registry/variations.test.tsx (renders, no errors, named
// controls, documented); write one of these when it has behaviour worth
// pinning down, like a limit, a locked item or a keyboard path.
//
// 1. Copy it beside the variation:
//    registry/variations/<component>/<component>-<variation>.test.tsx
//    (sync-variations skips *.test.tsx, so it isn't published).
// 2. Import the variation's default export and rename the tests.
// 3. Drive it the way people and agents do, then check what they'd see:
//    - user-event for clicks, typing and keys (`userEvent.setup()`);
//    - the agent bridge for "an agent can ...": `agent.snapshot()` reads what
//      an agent sees, `agent.act` runs the same calls a model makes (only on
//      components whose snapshot entry lists `actions`);
//    - `checkPattern` from @ui-sdk/core/testing when it is a known ARIA
//      pattern (listbox, menu, tabs, slider, combobox...).
//    jsdom has no layout: test drags, swipes and anything measured in the
//    browser instead (see step 5 of COMPONENTS-CHECKLIST.md).
// 4. Run `bun run test`.
//
// Example: registry/variations/transfer-list/transfer-list-permissions.test.tsx
import { act, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { settle } from "@ui-sdk/core/testing"
import { createAgent } from "@ui-sdk/react/agent"
import { expect, test } from "vitest"

// Replace with the variation, like:
// import Variation from "@/registry/variations/input/input-clear-button"
import Variation from "@/registry/variations/transfer-list/transfer-list-permissions"

// One bridge per file: create it before anything renders.
const agent = createAgent()

test("a person can <do the main thing>", async () => {
  const user = userEvent.setup()
  render(<Variation />)
  await act(settle)

  await user.click(screen.getByRole("button", { name: "<control name>" }))

  expect(screen.getByText("<what changed>")).toBeTruthy()
})

test("an agent can <do the main thing>", async () => {
  render(<Variation />)
  await act(settle)

  const result = await agent.act({
    steps: [{ ref: "<control name>", action: "press" }],
  })
  expect(result.ok, result.error?.message).toBe(true)
})
