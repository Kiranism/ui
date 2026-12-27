import { act, render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { settle } from "@ui-sdk/core/testing"
import { createAgent } from "@ui-sdk/react/agent"
import { expect, test } from "vitest"

import Variation from "@/registry/variations/transfer-list/transfer-list-permissions"

// One bridge per file: create it before anything renders.
const agent = createAgent()

const list = (name: string) => screen.getByRole("listbox", { name })

test("a person grants a scope with its button and the counts follow", async () => {
  const user = userEvent.setup()
  render(<Variation />)
  await act(settle)

  await user.click(
    screen.getByRole("button", { name: "Grant webhooks:manage" })
  )
  await act(settle)

  expect(within(list("Granted (3)")).getByText("webhooks:manage")).toBeTruthy()
  expect(
    within(list("Available (2)")).queryByText("webhooks:manage")
  ).toBeNull()
  // The row's button now revokes it.
  expect(
    screen.getByRole("button", { name: "Revoke webhooks:manage" })
  ).toBeTruthy()
})

test("an agent sees the scopes, and the change a person makes", async () => {
  const user = userEvent.setup()
  render(<Variation />)
  await act(settle)

  const scopes = () =>
    agent
      .snapshot()
      .find((entry) => !entry.offPage && entry.label === "API key scopes")
  expect(scopes()?.value).toEqual({
    available: ["invoices:write", "customers:write", "webhooks:manage"],
    granted: ["invoices:read", "customers:read"],
  })

  await user.click(screen.getByRole("button", { name: "Revoke invoices:read" }))
  await act(settle)

  expect(scopes()?.value).toMatchObject({ granted: ["customers:read"] })
})
