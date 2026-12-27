import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test } from "vitest"

import { WeeklyAvailability } from "@/registry/components/weekly-availability"
import BareFooterConfirmation from "@/registry/variations/alert-dialog/alert-dialog-bare-footer"
import NestedCheckboxGroups from "@/registry/variations/checkbox-group/checkbox-group-nested"

test("a nested permission group updates its parent and can be cleared by it", async () => {
  const user = userEvent.setup()
  render(<NestedCheckboxGroups />)

  const parent = screen.getByRole("checkbox", {
    name: "All billing permissions",
  })
  const branch = screen.getByRole("checkbox", {
    name: "All invoice permissions",
  })
  expect(parent.getAttribute("aria-checked")).toBe("mixed")
  expect(branch.getAttribute("aria-checked")).toBe("mixed")

  await user.click(
    screen.getByRole("checkbox", { name: "Update payment method" })
  )
  expect(branch.getAttribute("aria-checked")).toBe("true")
  expect(parent.getAttribute("aria-checked")).toBe("true")

  await user.click(parent)
  expect(branch.getAttribute("aria-checked")).toBe("false")
  expect(
    screen
      .getByRole("checkbox", { name: "Download invoices" })
      .getAttribute("aria-checked")
  ).toBe("false")
})

test("availability ranges can be added, copied to a disabled day, and removed there independently", async () => {
  const user = userEvent.setup()
  render(<WeeklyAvailability layout="labeled" />)

  const monday = within(
    screen.getByRole("region", { name: "Monday availability" })
  )
  const sunday = within(
    screen.getByRole("region", { name: "Sunday availability" })
  )
  expect(sunday.getByRole("switch").getAttribute("aria-checked")).toBe("false")

  await user.click(
    monday.getByRole("button", { name: "Add Monday time range" })
  )
  expect(monday.getAllByRole("group", { name: /^Monday range/ })).toHaveLength(
    2
  )

  await user.click(
    monday.getByRole("button", { name: "Copy Monday time ranges" })
  )
  await user.click(
    await screen.findByRole("checkbox", { name: "Copy to Sunday" })
  )
  await user.click(screen.getByRole("button", { name: "Copy selected days" }))
  expect(sunday.getByRole("switch").getAttribute("aria-checked")).toBe("true")
  expect(sunday.getAllByRole("group", { name: /^Sunday range/ })).toHaveLength(
    2
  )

  await user.click(
    sunday.getByRole("button", { name: "Remove Sunday range 1" })
  )
  expect(sunday.getAllByRole("group", { name: /^Sunday range/ })).toHaveLength(
    1
  )
  expect(monday.getAllByRole("group", { name: /^Monday range/ })).toHaveLength(
    2
  )
})

test("cancel preserves the draft and explicit confirmation deletes it", async () => {
  const user = userEvent.setup()
  render(<BareFooterConfirmation />)

  const trigger = screen.getByRole("button", { name: "Delete draft" })
  await user.click(trigger)
  await user.click(await screen.findByRole("button", { name: "Keep draft" }))
  expect(screen.queryByText("Draft deleted.")).toBeNull()

  await user.click(trigger)
  await user.click(
    await screen.findByRole("button", { name: "Delete report draft" })
  )
  expect(await screen.findByText("Draft deleted.")).toBeTruthy()
})
