import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test } from "vitest"

import DraftDialog from "@/registry/variations/dialog/dialog-discard-confirmation"
import DialogFromMenu from "@/registry/variations/dialog/dialog-from-menu"
import NestedDialogs from "@/registry/variations/dialog/dialog-nested"
import AnimatedPopover from "@/registry/variations/popover/popover-animated-shared"
import BookingConfirmation from "@/registry/variations/popover/popover-split-confirmation"
import IconTabs from "@/registry/variations/tabs/tabs-icon-tooltips"
import BookmarkToggle from "@/registry/variations/toggle/toggle-bookmark-toast"

test("icon tabs keep keyboard navigation when composed with tooltips", async () => {
  const user = userEvent.setup()
  render(<IconTabs />)

  const overview = screen.getByRole("tab", { name: "Overview" })
  const updates = screen.getByRole("tab", { name: "Updates" })
  await user.click(overview)
  await user.keyboard("{ArrowRight}")
  expect(document.activeElement).toBe(updates)
  await user.keyboard("{Enter}")
  expect(updates.getAttribute("aria-selected")).toBe("true")
  expect(
    screen.getByRole("tabpanel", { name: "Updates" }).textContent
  ).toContain("Three project updates")
})

test("a dialog opened by a menu item returns focus to the menu trigger", async () => {
  const user = userEvent.setup()
  render(<DialogFromMenu />)

  const menu = screen.getByRole("button", { name: "Workspace actions" })
  await user.click(menu)
  await user.click(screen.getByRole("menuitem", { name: "Workspace settings" }))
  const dialog = await screen.findByRole("dialog", {
    name: "Workspace settings",
  })
  await user.click(within(dialog).getByRole("button", { name: "Done" }))
  expect(document.activeElement).toBe(menu)
})

test("the nested dialog saves into its parent and returns focus", async () => {
  const user = userEvent.setup()
  render(<NestedDialogs />)

  await user.click(screen.getByRole("button", { name: "Manage team member" }))
  const parent = await screen.findByRole("dialog", { name: "Team member" })
  const edit = within(parent).getByRole("button", {
    name: "Edit member details",
  })
  await user.click(edit)
  const child = await screen.findByRole("dialog", {
    name: "Edit member details",
  })
  const name = within(child).getByRole("textbox", { name: "Member name" })
  await user.clear(name)
  await user.type(name, "Jordan Hale")
  await user.click(within(child).getByRole("button", { name: "Save member" }))
  expect(within(parent).getByRole("status").textContent).toBe("Jordan Hale")
  expect(document.activeElement).toBe(edit)
})

test("cancel and Escape both guard a dirty draft and allow it to be discarded", async () => {
  const user = userEvent.setup()
  render(<DraftDialog />)

  await user.click(screen.getByRole("button", { name: "New workspace update" }))
  await user.type(
    await screen.findByRole("textbox", { name: "Update message" }),
    "Draft"
  )
  await user.click(screen.getByRole("button", { name: "Cancel draft" }))
  const warning = await screen.findByRole("alertdialog", {
    name: "Discard this draft?",
  })
  await user.click(
    within(warning).getByRole("button", { name: "Keep editing" })
  )
  expect(
    (
      screen.getByRole("textbox", {
        name: "Update message",
      }) as HTMLTextAreaElement
    ).value
  ).toBe("Draft")

  await user.keyboard("{Escape}")
  const second = await screen.findByRole("alertdialog", {
    name: "Discard this draft?",
  })
  await user.click(
    within(second).getByRole("button", { name: "Discard update" })
  )
  expect(screen.queryByRole("dialog", { name: "Write an update" })).toBeNull()

  await user.click(screen.getByRole("button", { name: "New workspace update" }))
  expect(
    (
      (await screen.findByRole("textbox", {
        name: "Update message",
      })) as HTMLTextAreaElement
    ).value
  ).toBe("")
})

test("the shared popover moves to the second trigger and replaces its content", async () => {
  const user = userEvent.setup()
  render(<AnimatedPopover />)

  const notifications = screen.getByRole("button", { name: "Notifications" })
  const profile = screen.getByRole("button", { name: "Profile" })
  await user.click(notifications)
  expect(
    await screen.findByRole("dialog", { name: "Notifications" })
  ).toBeTruthy()
  await user.click(profile)
  expect(await screen.findByRole("dialog", { name: "Profile" })).toBeTruthy()
  expect(notifications.getAttribute("aria-expanded")).toBe("false")
  expect(profile.getAttribute("aria-expanded")).toBe("true")
})

test("split confirmation resolves only the selected appointments", async () => {
  const user = userEvent.setup()
  render(<BookingConfirmation />)

  const trigger = screen.getByRole("button", {
    name: "Choose appointment times",
  })
  await user.click(trigger)
  await user.click(await screen.findByRole("checkbox", { name: "09:00–09:30" }))
  await user.click(screen.getByRole("button", { name: "Confirm selected" }))
  expect(screen.getByRole("status").textContent).toBe(
    "2 appointments confirmed."
  )

  await user.click(trigger)
  expect(
    await screen.findByRole("checkbox", { name: "09:00–09:30" })
  ).toBeTruthy()
  expect(screen.queryByRole("checkbox", { name: "12:00–12:30" })).toBeNull()
  await user.click(screen.getByRole("button", { name: "Reject selected" }))
  expect(screen.getByRole("status").textContent).toBe("1 appointment rejected.")
})

test("bookmarking announces success and keeps pressed state until removed", async () => {
  const user = userEvent.setup()
  render(<BookmarkToggle />)

  await user.click(screen.getByRole("button", { name: "Add bookmark" }))
  expect((await screen.findAllByText("Bookmark saved")).length).toBeGreaterThan(
    0
  )
  const remove = screen.getByRole("button", { name: "Remove bookmark" })
  expect(remove.getAttribute("aria-pressed")).toBe("true")
  await user.click(remove)
  expect(
    screen
      .getByRole("button", { name: "Add bookmark" })
      .getAttribute("aria-pressed")
  ).toBe("false")
})
