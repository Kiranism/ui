import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test } from "vitest"

import ReportCategory from "./variations/select/select-option-icons"
import Name from "./variations/field/field-description"
import Label from "./variations/label/label-input"
import Delivery from "./variations/label/label-radio-group"
import Editor from "./variations/menubar/menubar-editor"
import View from "./variations/menubar/menubar-view"
import Pages from "./variations/pagination/pagination-numbered"
import Simple from "./variations/pagination/pagination-previous-next"
import Range from "./variations/pagination/pagination-range-select"
import Setup from "./variations/stepper/stepper-setup"
import Stages from "./variations/stepper/stepper-vertical"
import Inbox from "./variations/resizable/resizable-inbox"
import Query from "./variations/resizable/resizable-vertical"

test("Field provides the label, focus target and help text", async () => {
  const user = userEvent.setup()
  render(<Name />)
  await user.click(screen.getByText("Name"))
  expect(document.activeElement).toBe(
    screen.getByRole("textbox", {
      name: "Name",
      description: "Visible on your profile.",
    })
  )
})

test("an SDK label only focuses the input in its own instance", async () => {
  const user = userEvent.setup()
  render(
    <>
      <Label />
      <Label />
    </>
  )
  await user.click(screen.getAllByText("Project name")[1])
  expect(document.activeElement).toBe(screen.getAllByRole("textbox")[1])
})

test("a group label reaches the selected radio", async () => {
  const user = userEvent.setup()
  render(<Delivery />)
  await user.click(screen.getByText("Express"))
  await user.click(screen.getByText("Delivery method"))
  expect(document.activeElement).toBe(
    screen.getByRole("radio", { name: "Express", checked: true })
  )
})

test("a menu choice changes the preview and restores keyboard focus", async () => {
  const user = userEvent.setup()
  render(<Editor />)
  await user.tab()
  await user.keyboard("{ArrowRight}{ArrowDown}")
  await user.click(await screen.findByRole("menuitem", { name: "Center" }))
  expect(screen.getByText("Project brief").className).toContain("text-center")
  await waitFor(() => expect(document.activeElement?.textContent).toBe("Align"))
})

test("the view menu toggles the preview", async () => {
  const user = userEvent.setup()
  render(<View />)
  await user.click(screen.getByText("View"))
  await user.click(
    await screen.findByRole("menuitemcheckbox", { name: "Show preview" })
  )
  expect(screen.queryByText(/Preview ·/)).toBeNull()
})

test("numbered navigation updates the current page and the last boundary", async () => {
  const user = userEvent.setup()
  render(<Pages />)
  await user.click(screen.getByLabelText("Page 12"))
  expect(screen.getByLabelText("Page 12").getAttribute("aria-current")).toBe(
    "page"
  )
  expect(screen.getByText("Next").getAttribute("aria-disabled")).toBe("true")
  await user.click(screen.getByText("Previous"))
  expect(screen.getByRole("status").textContent).toBe("Page 11 of 12")
})

test("previous and next stop at the first page", async () => {
  const user = userEvent.setup()
  render(<Simple />)
  await user.click(screen.getByText("Next"))
  await user.click(screen.getByText("Previous"))
  expect(screen.getByText("Previous").getAttribute("aria-disabled")).toBe(
    "true"
  )
  expect(screen.getByRole("status").textContent).toBe("Page 1 of 6")
})

test("range selection and the SDK pagination buttons stay in sync", async () => {
  const user = userEvent.setup()
  render(<Range />)
  const trigger = screen.getByRole("combobox", { name: "Record range" })
  await user.click(trigger)
  await user.click(await screen.findByRole("option", { name: "61–75" }))
  expect(screen.getByText("Next range").getAttribute("aria-disabled")).toBe(
    "true"
  )
  await user.click(screen.getByText("Previous range"))
  expect(trigger.textContent).toContain("41–60")
})

test("linear steps prevent skipping and preserve edits when going back", async () => {
  const user = userEvent.setup()
  render(<Setup />)
  expect(
    screen.getByRole("button", { name: "Review" }).getAttribute("aria-disabled")
  ).toBe("true")
  const input = screen.getByLabelText("Workspace name")
  await user.clear(input)
  await user.type(input, "Orion")
  await user.click(screen.getByText("Next"))
  await user.click(screen.getByText("Next"))
  expect(screen.getByText("Orion · Product")).toBeTruthy()
  await user.click(screen.getByText("Back"))
  await user.click(screen.getByText("Back"))
  expect(screen.getByDisplayValue("Orion")).toBeTruthy()
})

test("nonlinear steps support direct selection", async () => {
  const user = userEvent.setup()
  render(<Stages />)
  await user.click(screen.getByRole("button", { name: "Ship" }))
  expect(screen.getByText(/Publish the release/)).toBeTruthy()
  expect(
    screen.getByRole("button", { name: "Ship" }).getAttribute("aria-current")
  ).toBe("step")
})

test.each([
  [Inbox, "Resize inbox", "{ArrowRight}"],
  [Query, "Resize query output", "{ArrowDown}"],
] as const)(
  "a keyboard move resizes the panel next to %s",
  async (View, name, key) => {
    const user = userEvent.setup()
    render(<View />)
    const handle = screen.getByRole("separator", { name })
    const size = () => Number(handle.getAttribute("aria-valuenow"))
    const before = size()
    await user.tab()
    await user.keyboard(key)
    expect(size()).toBeGreaterThan(before)
  }
)

test("icon choices carry plain values through the SDK bridge", async () => {
  const user = userEvent.setup()
  const { createAgent } = await import("@ui-sdk/react/agent")
  const bridge = createAgent()
  render(<ReportCategory />)
  const read = () =>
    structuredClone(bridge.snapshot()).find(
      (control) => control.label === "Report category" && !control.offPage
    )
  expect(read()?.value).toBe("analytics")
  const trigger = screen.getByRole("combobox", { name: "Report category" })
  await user.click(trigger)
  const option = await screen.findByRole("option", { name: "Documents" })
  expect(option.querySelector("svg")).toBeTruthy()
  await user.click(option)
  expect(read()?.value).toBe("documents")
  expect(trigger.textContent).toContain("Documents")
  expect(trigger.querySelector("svg")).toBeTruthy()
})
