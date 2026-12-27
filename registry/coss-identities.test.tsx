import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test } from "vitest"

import AvatarButton from "@/registry/variations/avatar/avatar-profile-button"
import AvatarPhoto from "@/registry/variations/avatar/avatar-with-photo"
import RemovableBadge from "@/registry/variations/badge/badge-removable"
import SelectableBadge from "@/registry/variations/badge/badge-selectable"
import BreadcrumbMenu from "@/registry/variations/breadcrumb/breadcrumb-collapsed-menu"
import DatabaseBreadcrumb from "@/registry/variations/breadcrumb/breadcrumb-with-select"

test("the photo avatar keeps a named initials fallback if the image fails", () => {
  const { container } = render(<AvatarPhoto />)

  const photo = container.querySelector("img")!
  expect(photo.alt).toBe("Riley Morgan")
  fireEvent.error(photo)
  expect(screen.getByText("RM")).toBeTruthy()
  expect(screen.getByText("Riley Morgan")).toBeTruthy()
})

test("an avatar button opens a named profile dialog using the keyboard", async () => {
  const user = userEvent.setup()
  render(<AvatarButton />)

  const button = screen.getByRole("button", {
    name: "Open Riley Morgan’s profile",
  })
  await user.tab()
  expect(document.activeElement).toBe(button)
  await user.keyboard("{Enter}")
  expect(
    await screen.findByRole("dialog", { name: "Riley Morgan" })
  ).toBeTruthy()
})

test("a selectable badge toggles by keyboard and retains its checkbox name", async () => {
  const user = userEvent.setup()
  render(<SelectableBadge />)

  const checkbox = screen.getByRole("checkbox", { name: "Priority" })
  expect(checkbox.getAttribute("aria-checked")).toBe("true")
  await user.tab()
  await user.keyboard(" ")
  expect(checkbox.getAttribute("aria-checked")).toBe("false")
})

test("removing and restoring a filter badge keeps a reachable focus target", async () => {
  const user = userEvent.setup()
  render(<RemovableBadge />)

  await user.tab()
  await user.keyboard("{Enter}")
  const restore = await screen.findByRole("button", {
    name: "Restore Revenue filter",
  })
  await waitFor(() => expect(document.activeElement).toBe(restore))
  await user.keyboard("{Enter}")
  await waitFor(() =>
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Remove Revenue filter" })
    )
  )
})

test("the collapsed breadcrumb exposes native destination links", async () => {
  const user = userEvent.setup()
  render(<BreadcrumbMenu />)

  await user.click(
    screen.getByRole("button", { name: "Show hidden breadcrumb levels" })
  )
  expect(
    (
      await screen.findByRole("menuitem", { name: "Installation" })
    ).getAttribute("href")
  ).toBe("/docs/installation")
  await user.keyboard("{Escape}")
  expect(screen.queryByRole("menuitem", { name: "Installation" })).toBeNull()
})

test("choosing a branch in the breadcrumb updates the active database", async () => {
  const user = userEvent.setup()
  render(<DatabaseBreadcrumb />)

  await user.click(screen.getByRole("combobox", { name: "Select database" }))
  await user.click(await screen.findByRole("option", { name: "Atlas" }))
  expect(screen.getByRole("status").textContent).toBe("Viewing Atlas database")
})
