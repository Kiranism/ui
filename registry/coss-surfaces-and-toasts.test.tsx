import { render, screen, waitFor, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test, vi } from "vitest"

import ProjectCard from "@/registry/variations/card/card-frame-header-footer"
import FrameAction from "@/registry/variations/card/card-frame-action"
import CollapsibleFrame from "@/registry/variations/frame/frame-collapsible"
import SelectedTable from "@/registry/variations/table/table-framed-selection"
import FlightTable from "@/registry/variations/table/table-card-frame-flights"
import * as notifications from "@/components/ui/toast"
import DelayedError from "@/registry/variations/toast/toast-anchored-error"
import AnchoredCopy from "@/registry/variations/toast/toast-anchored-copy"
import AnchoredError from "@/registry/variations/toast/toast-anchored-deduplicated-error"
import CancelableToast from "@/registry/variations/toast/toast-cancelable-promise"
import PromiseToast from "@/registry/variations/toast/toast-promise"
import UndoToast from "@/registry/variations/toast/toast-undo"

test("a framed project card submits the selected framework and project name", async () => {
  const user = userEvent.setup()
  render(<ProjectCard />)

  await user.type(screen.getByRole("textbox", { name: "Name" }), "Atlas")
  await user.click(screen.getByRole("combobox", { name: "Framework" }))
  await user.click(await screen.findByRole("option", { name: "Astro" }))
  await user.click(screen.getByRole("button", { name: "Deploy" }))

  expect(screen.getByText("Project draft: Atlas · Astro")).toBeTruthy()
})

test("the card-frame header action replaces the empty state after adding a project", async () => {
  const user = userEvent.setup()
  render(<FrameAction />)

  await user.click(screen.getByRole("button", { name: "Add project" }))
  const dialog = await screen.findByRole("dialog", { name: "Add project" })
  await user.type(
    within(dialog).getByRole("textbox", { name: "Project name" }),
    "Atlas"
  )
  await user.click(
    within(dialog).getByRole("button", { name: "Create project" })
  )

  expect(
    within(screen.getByRole("list", { name: "Projects" })).getByText("Atlas")
  ).toBeTruthy()
  expect(screen.queryByText("No projects yet")).toBeNull()
})

test("a frame can expand, be removed, and be restored by keyboard", async () => {
  const user = userEvent.setup()
  render(<CollapsibleFrame />)

  await user.tab()
  await user.keyboard("{Enter}")
  expect(await screen.findByText("Recent activity")).toBeTruthy()
  await user.click(screen.getByRole("button", { name: "Remove section" }))
  const restore = screen.getByRole("button", { name: "Restore section" })
  await waitFor(() => expect(document.activeElement).toBe(restore))
  await user.keyboard("{Enter}")
  expect(screen.getByRole("button", { name: "Activity summary" })).toBeTruthy()
})

test("selecting one project makes the header mixed and selecting all preserves the budget total", async () => {
  const user = userEvent.setup()
  render(<SelectedTable />)

  const all = screen.getByRole("checkbox", { name: "Select all projects" })
  const first = screen.getByRole("checkbox", {
    name: "Select Website redesign",
  })
  await user.click(first)
  expect(all.getAttribute("aria-checked")).toBe("mixed")
  await user.click(all)
  expect(all.getAttribute("aria-checked")).toBe("true")
  expect(screen.getByText("$39,550")).toBeTruthy()
  await user.click(all)
  expect(first.getAttribute("aria-checked")).toBe("false")
})

test("the flight table sorts with a button and pages without losing its selection", async () => {
  const user = userEvent.setup()
  render(<FlightTable />)

  const table = screen.getByRole("table", { name: "Flight departures" })
  const sort = within(table).getByRole("button", { name: "Flight" })
  sort.focus()
  await user.keyboard("{Enter}")
  expect(sort.closest("th")?.getAttribute("aria-sort")).toBe("ascending")
  await user.keyboard("{Enter}")
  expect(sort.closest("th")?.getAttribute("aria-sort")).toBe("descending")

  const first = within(table)
    .getAllByRole("checkbox")
    .find(
      (element) =>
        element !==
        within(table).getByRole("checkbox", {
          name: "Select all flights on this page",
        })
    )!
  const name = first.getAttribute("aria-label")!
  await user.click(first)
  await user.click(screen.getByRole("button", { name: "Next" }))
  expect(within(table).queryByRole("checkbox", { name })).toBeNull()
  await user.click(screen.getByRole("button", { name: "Previous" }))
  expect(
    within(table).getByRole("checkbox", { name }).getAttribute("aria-checked")
  ).toBe("true")

  await user.click(
    screen.getByRole("combobox", { name: "Select result range" })
  )
  await user.click(await screen.findByRole("option", { name: "11-20" }))
  expect(within(table).queryByRole("checkbox", { name })).toBeNull()
})

test("toast Undo restores the archived draft", async () => {
  const user = userEvent.setup()
  render(<UndoToast />)

  await user.click(screen.getByRole("button", { name: "Archive draft" }))
  const undo = await screen.findByRole("button", { name: "Undo" })
  await user.click(undo)
  expect(screen.getByText("Draft available")).toBeTruthy()
  expect(await screen.findByText("Draft restored")).toBeTruthy()
})

test("a failing promise replaces its loading toast", async () => {
  const user = userEvent.setup()
  render(<PromiseToast />)

  await user.click(screen.getByRole("button", { name: "Run failed request" }))
  expect(await screen.findByText("Loading report")).toBeTruthy()
  expect(
    await screen.findByText("Report unavailable", undefined, { timeout: 2500 })
  ).toBeTruthy()
  expect(screen.queryByText("Loading report")).toBeNull()
})

test("cancelling a report replaces the loading toast and releases the generator", async () => {
  const user = userEvent.setup()
  render(<CancelableToast />)

  await user.click(screen.getByRole("button", { name: "Generate report" }))
  await user.click(await screen.findByRole("button", { name: "Cancel" }))
  expect(await screen.findByText("Cancelled")).toBeTruthy()
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: "Generate report" })
      .disabled
  ).toBe(false)
  expect(screen.queryByRole("button", { name: "Cancel" })).toBeNull()
})

test("an anchored copy toast reports clipboard success close to the button", async () => {
  const user = userEvent.setup()
  render(<AnchoredCopy />)

  await user.click(screen.getByRole("button", { name: "Copy link" }))
  const region = await screen.findByRole("region", {
    name: /Button notifications/,
  })
  expect(within(region).getByText("Copied!")).toBeTruthy()
  expect(await navigator.clipboard.readText()).toBe("https://example.com")
})

test("repeated anchored errors update one notification instead of stacking", async () => {
  const user = userEvent.setup()
  render(<AnchoredError />)

  const save = screen.getByRole("button", { name: "Save draft" })
  await user.click(save)
  await user.click(save)
  await user.click(save)
  const region = await screen.findByRole("region", {
    name: /Button notifications/,
  })
  expect(within(region).getAllByText("Could not save draft")).toHaveLength(1)
})

test("leaving the preview cancels a pending notification", async () => {
  const user = userEvent.setup()
  const toaster = notifications.createToaster<unknown>()
  const factory = vi
    .spyOn(notifications, "createToaster")
    .mockReturnValue(toaster)
  const error = vi.spyOn(toaster, "error")
  try {
    const { unmount } = render(<DelayedError />)
    await user.click(screen.getByRole("button", { name: "Submit" }))
    expect(screen.getByText("Submitting…")).toBeTruthy()
    unmount()
    await new Promise((resolve) => setTimeout(resolve, 850))
    expect(error).not.toHaveBeenCalled()
  } finally {
    error.mockRestore()
    factory.mockRestore()
  }
})
