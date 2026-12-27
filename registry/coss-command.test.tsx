import { render, screen, waitFor, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test } from "vitest"

import GroupedPalette from "@/registry/variations/command/command-grouped-palette"
import AssistantPalette from "@/registry/variations/command/command-with-assistant"

test("the grouped command palette opens from its shortcut and runs a filtered command", async () => {
  const user = userEvent.setup()
  render(<GroupedPalette />)

  await user.keyboard("{Control>}j{/Control}")
  const palette = await screen.findByRole("dialog", { name: "Command palette" })
  const search = within(palette).getByRole("combobox", {
    name: /search for apps/i,
  })
  await waitFor(() => expect(document.activeElement).toBe(search))
  expect(
    within(palette).getByRole("group", { name: "Suggestions" })
  ).toBeTruthy()
  expect(within(palette).getByRole("group", { name: "Commands" })).toBeTruthy()

  await user.type(search, "snippet")
  await user.keyboard("{Enter}")
  expect(await screen.findByText("Selected Create Snippet")).toBeTruthy()
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
})

test("an unmatched search submits an example question with Enter and exposes answer references", async () => {
  const user = userEvent.setup()
  render(<AssistantPalette />)

  await user.click(
    screen.getByRole("button", { name: "Command palette with AI" })
  )
  const palette = await screen.findByRole("dialog", {
    name: "Command palette with AI",
  })
  const search = within(palette).getByRole("combobox", {
    name: /type a command/i,
  })
  await user.type(search, "How do I invite guests?")
  expect(within(palette).getByText("No results found.")).toBeTruthy()
  await user.keyboard("{Enter}")
  expect(await screen.findByText("Generating example response…")).toBeTruthy()
  const reference = await screen.findByRole(
    "link",
    { name: "Team collaboration" },
    { timeout: 2000 }
  )
  const destination = reference.getAttribute("href")?.slice(1)
  expect(destination && document.getElementById(destination)).toBeTruthy()
  expect(screen.getByText("You asked: How do I invite guests?")).toBeTruthy()
})

test("Tab enters the assistant and Escape returns to search before closing the palette", async () => {
  const user = userEvent.setup()
  render(<AssistantPalette />)

  await user.click(
    screen.getByRole("button", { name: "Command palette with AI" })
  )
  const search = await screen.findByRole("combobox", {
    name: /type a command/i,
  })
  await waitFor(() => expect(document.activeElement).toBe(search))
  await user.tab()
  const question = await screen.findByRole("textbox", {
    name: "Ask a question",
  })
  await waitFor(() => expect(document.activeElement).toBe(question))
  await user.type(question, "Project settings{Enter}")
  expect(await screen.findByText("Generating example response…")).toBeTruthy()
  await user.keyboard("{Escape}")

  const restored = await screen.findByRole("combobox", {
    name: /type a command/i,
  })
  await waitFor(() => expect(document.activeElement).toBe(restored))
  expect(screen.queryByText("Generating example response…")).toBeNull()
  await user.keyboard("{Escape}")
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
})
