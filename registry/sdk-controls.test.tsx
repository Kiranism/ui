import { fireEvent, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test } from "vitest"

import {
  Infobar,
  InfobarProvider,
  InfobarRail,
} from "@/registry/components/infobar"
import Prefix from "@/registry/variations/input-group/input-group-prefix"
import PasswordStrength from "@/registry/variations/input-group/input-group-password-strength"
import WorkspaceViews from "@/registry/variations/tooltip/tooltip-animated-vertical"
import LassoSeats from "@/registry/variations/lasso/lasso-seats"

test("the Infobar rail toggles the same panel as the trigger", async () => {
  const user = userEvent.setup()
  const { container } = render(
    <InfobarProvider defaultOpen>
      <Infobar>
        <InfobarRail />
      </Infobar>
    </InfobarProvider>
  )
  const panel = container.querySelector('[data-slot="infobar"]')
  expect(panel?.getAttribute("data-state")).toBe("expanded")
  await user.click(screen.getByRole("button", { name: "Toggle help panel" }))
  expect(panel?.getAttribute("data-state")).toBe("collapsed")
})

test("Lasso uses the platform shortcut and skips taken seats and repeats", () => {
  render(<LassoSeats />)
  const seats = screen.getAllByRole("option")
  const first = seats[0]
  const selected = () => screen.queryAllByRole("option", { selected: true })
  fireEvent.keyDown(first, { key: " " })
  expect(selected()).toEqual([first])
  fireEvent.keyDown(first, { key: " ", repeat: true })
  expect(selected()).toEqual([first])
  fireEvent.keyDown(first, { key: "a", ctrlKey: true, altKey: true })
  expect(selected()).toEqual([first])
  fireEvent.keyDown(first, { key: "a", ctrlKey: true })
  expect(selected()).toEqual(
    seats.filter((seat) => seat.getAttribute("aria-disabled") !== "true")
  )
})

test("the tooltip group keeps exactly one workspace view pressed", async () => {
  const user = userEvent.setup()
  render(<WorkspaceViews />)
  const projects = screen.getByRole("button", { name: "Projects" })
  await user.click(projects)
  await user.click(projects)
  expect(screen.getAllByRole("button", { pressed: true })).toEqual([projects])
  expect(screen.getByRole("status").textContent).toBe("Projects selected")
})

test("the password meter tracks requirements across visibility changes", async () => {
  const user = userEvent.setup()
  render(<PasswordStrength />)
  const field = screen.getByLabelText<HTMLInputElement>("Password")
  await user.type(field, "Example123!")
  await user.click(screen.getByRole("button", { name: "Show password" }))
  expect(field.type).toBe("text")
  expect(field.value).toBe("Example123!")
  expect(
    screen
      .getByRole("meter", { name: "Password strength" })
      .getAttribute("aria-valuenow")
  ).toBe("4")
  await user.click(screen.getByRole("button", { name: "Hide password" }))
  expect(field.type).toBe("password")
})

test("pressing an input group prefix focuses its field through the SDK", async () => {
  const user = userEvent.setup()
  render(<Prefix />)
  await user.click(screen.getByText("i.cal.com/"))
  expect(document.activeElement).toBe(screen.getByLabelText("Set your URL"))
})
