import { fireEvent, render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test } from "vitest"

import Board from "./variations/kanban/kanban-review-limit"
import Invitation from "./variations/notification-card/notification-card-invitation"
import Regions from "./variations/faceted/faceted-removable-chips"
import Labels from "./variations/token-input/token-input-form"
import Orders from "./variations/area-chart-card/area-chart-card-range"
import Filter from "./variations/faceted/faceted-with-counts"
import Attachments from "./variations/file-input/file-input-validation"
import Columns from "./variations/listbox/listbox-bulk-selection"
import Hours from "./variations/listbox/listbox-horizontal"
import Export from "./variations/loading-button/loading-button-cancel"
import Feed from "./variations/notification-card/notification-card-grouped"
import Topics from "./variations/token-input/token-input-suggestions"
import Permissions from "./variations/tree/tree-permissions"
import Files from "./variations/tree/tree-search"
import Bulk from "./variations/ui-sdk-textarea/ui-sdk-textarea-bulk-entry"
import Palette from "./variations/color-picker/color-picker-swatches"
import Inspector from "./variations/infobar/infobar-inspector"

test("order totals and dates follow the selected range", async () => {
  const user = userEvent.setup()
  render(<Orders />)
  expect(screen.getByText("558 orders in 7 days")).toBeTruthy()
  await user.click(screen.getByRole("radio", { name: "14 days" }))
  expect(screen.getByText("Jun 1 – Jun 14")).toBeTruthy()
  expect(screen.getByText("1028 orders in 14 days")).toBeTruthy()
})

test("adding and clearing a facet updates the orders", async () => {
  const user = userEvent.setup()
  render(<Filter />)
  expect(screen.getByText("2 of 5 orders")).toBeTruthy()
  await user.click(screen.getByText("Status (1)"))
  await user.click(await screen.findByRole("option", { name: /Pending/ }))
  expect(screen.getByText("4 of 5 orders")).toBeTruthy()
  await user.click(screen.getByText("Clear statuses"))
  expect(screen.getByText("5 of 5 orders")).toBeTruthy()
})

test("a mixed upload keeps valid documents and explains rejected ones", async () => {
  const { container } = render(<Attachments />)
  const input = container.querySelector('input[type="file"]')!
  const valid = new File(["data"], "invoice.pdf", { type: "application/pdf" })
  const invalid = new File(["data"], "note.txt", { type: "text/plain" })
  fireEvent.change(input, { target: { files: [valid, invalid] } })
  expect((await screen.findByRole("alert")).textContent).toContain(
    "Only PDF files are accepted"
  )
  expect(screen.getByText("invoice.pdf")).toBeTruthy()
  fireEvent.change(input, {
    target: {
      files: [new File(["data"], "extra.pdf", { type: "application/pdf" })],
    },
  })
  expect(await screen.findByText("extra.pdf")).toBeTruthy()
  expect(screen.queryByRole("alert")).toBeNull()
})

test("bulk column actions update selection in the list", async () => {
  const user = userEvent.setup()
  render(<Columns />)
  await user.click(screen.getByRole("button", { name: "Select all" }))
  expect(screen.getAllByRole("option", { selected: true })).toHaveLength(5)
  await user.click(screen.getByRole("button", { name: "Clear all" }))
  expect(screen.queryAllByRole("option", { selected: true })).toHaveLength(0)
})

test("horizontal keyboard navigation updates office hours", async () => {
  const user = userEvent.setup()
  render(<Hours />)
  await user.tab()
  await user.keyboard("{ArrowRight}")
  expect(screen.getByText("Tuesday · 1 pm – 5 pm")).toBeTruthy()
})

test("a canceled export can start again", async () => {
  const user = userEvent.setup()
  render(<Export />)
  const start = screen.getByRole("button", { name: "Prepare report" })
  await user.click(start)
  expect(start.getAttribute("aria-busy")).toBe("true")
  await user.click(screen.getByRole("button", { name: "Cancel export" }))
  expect(screen.getByText("Export canceled")).toBeTruthy()
  expect(start.hasAttribute("disabled")).toBe(false)
  await user.click(start)
  expect(screen.getByText("Preparing CSV…")).toBeTruthy()
})

test("the unread badge follows individual and bulk actions", async () => {
  const user = userEvent.setup()
  render(<Feed />)
  await user.click(
    screen.getByRole("button", { name: "Mark New reply as read" })
  )
  expect(screen.getByText("2 unread")).toBeTruthy()
  await user.click(screen.getByRole("button", { name: "Mark all as read" }))
  expect(screen.getByText("0 unread")).toBeTruthy()
  expect(
    screen.queryByRole("button", { name: "Mark Report ready as read" })
  ).toBeNull()
})

test("a topic can be added, removed and suggested again", async () => {
  const user = userEvent.setup()
  render(<Topics />)
  await user.click(screen.getByRole("button", { name: "Add Mobile" }))
  await user.click(await screen.findByLabelText("Remove Mobile"))
  expect(await screen.findByRole("button", { name: "Add Mobile" })).toBeTruthy()
})

test("checking a branch includes its children in the count", async () => {
  const user = userEvent.setup()
  render(<Permissions />)
  const billing = screen.getByRole("treeitem", { name: "Billing" })
  await user.click(billing.querySelector('[data-slot="tree-checkbox"]')!)
  expect(screen.getByText("Permissions selected · 3")).toBeTruthy()
  expect(
    screen
      .getByRole("treeitem", { name: "Issue refunds" })
      .getAttribute("aria-checked")
  ).toBe("true")
})

test("file search reveals matches and restores the initial folders", async () => {
  const user = userEvent.setup()
  render(<Files />)
  const field = screen.getByLabelText("Search files")
  await user.type(field, "sales")
  expect(screen.getByRole("treeitem", { name: "Sales review.md" })).toBeTruthy()
  expect(screen.queryByText("Usage.csv")).toBeNull()
  await user.type(field, "xyz")
  expect(screen.getByText("No files found")).toBeTruthy()
  await user.clear(field)
  expect(
    screen
      .getByRole("treeitem", { name: "Notes" })
      .getAttribute("aria-expanded")
  ).toBe("false")
})

test("bulk entry trims lines and skips blank or repeated IDs", async () => {
  const user = userEvent.setup()
  render(<Bulk />)
  const field = screen.getByLabelText("Product IDs")
  await user.clear(field)
  await user.click(field)
  await user.paste("  A42\n\nB12\nA42")
  expect(
    within(screen.getByRole("list"))
      .getAllByRole("listitem")
      .map((item) => item.textContent)
  ).toEqual(["A42", "B12"])
})

test("the preset name follows the project color", async () => {
  const user = userEvent.setup()
  render(<Palette />)
  await user.click(screen.getByLabelText("Rose"))
  expect(screen.getByText("Rose").getAttribute("role")).toBe("status")
})

test("the file inspector switches views and closes", async () => {
  const user = userEvent.setup()
  render(<Inspector />)
  await user.click(screen.getByRole("button", { name: "Details" }))
  expect(
    screen
      .getByRole("button", { name: "Details" })
      .getAttribute("aria-expanded")
  ).toBe("true")
  await user.click(screen.getByRole("button", { name: "Activity" }))
  expect(screen.getByText("Ana added a comment")).toBeTruthy()
  await user.click(screen.getByRole("button", { name: "Close inspector" }))
  expect(
    screen
      .getByRole("button", { name: "Activity" })
      .getAttribute("aria-expanded")
  ).toBe("false")
})

test("keyboard moves respect the review limit", async () => {
  const user = userEvent.setup()
  render(<Board />)
  await user.tab()
  await user.keyboard(" {ArrowRight} ")
  expect(screen.getByText("2 / 2")).toBeTruthy()
  screen.getByText("Update filters").focus()
  await user.keyboard(" {ArrowRight} ")
  expect(screen.getByText(/Review is full/)).toBeTruthy()
  expect(screen.getByText("2 / 2")).toBeTruthy()
  screen.getByText("Polish search").focus()
  await user.keyboard(" {ArrowLeft} ")
  expect(screen.getByText("1 / 2")).toBeTruthy()
  expect(screen.queryByText(/Review is full/)).toBeNull()
  screen.getByText("Update filters").focus()
  await user.keyboard(" {ArrowRight} ")
  expect(screen.getByText("2 / 2")).toBeTruthy()
})

test("an invitation can be undone before making a different decision", async () => {
  const user = userEvent.setup()
  render(<Invitation />)
  await user.click(screen.getByRole("button", { name: "Accept" }))
  expect(screen.getByText("You joined Studio as an editor.")).toBeTruthy()
  await user.click(screen.getByRole("button", { name: "Undo" }))
  await user.click(screen.getByRole("button", { name: "Decline" }))
  expect(screen.getByText("You declined the invitation.")).toBeTruthy()
})

test("removing a region chip updates the selection inside the popup", async () => {
  const user = userEvent.setup()
  render(<Regions />)
  await user.click(screen.getByRole("button", { name: "Remove Europe" }))
  await user.click(screen.getByText("Region"))
  expect(
    (await screen.findByRole("option", { name: "Europe" })).getAttribute(
      "aria-selected"
    )
  ).toBe("false")
  expect(
    screen
      .getByRole("option", { name: "Americas" })
      .getAttribute("aria-selected")
  ).toBe("true")
})

test("tag form submits only the remaining labels", async () => {
  const user = userEvent.setup()
  render(<Labels />)
  await user.click(await screen.findByLabelText("Remove Bug"))
  await user.click(screen.getByRole("button", { name: "Save labels" }))
  const saved = screen.getByText("Saved labels")
  expect(within(saved).getByText("Checkout")).toBeTruthy()
  expect(within(saved).queryByText("Bug")).toBeNull()
})
