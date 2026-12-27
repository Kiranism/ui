import { render, screen, waitFor, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test, vi } from "vitest"

import { ConversationInboxDrawer } from "./conversation-inbox-drawer"

test("the mobile chat drawer opens from the bottom and keeps the draft after closing", async () => {
  const user = userEvent.setup()
  render(<ConversationInboxDrawer />)
  const trigger = screen.getByRole("button", { name: "Open chat" })

  await user.click(trigger)
  const chat = await screen.findByRole("dialog", { name: "Chat" })
  expect(chat.getAttribute("data-swipe-direction")).toBe("down")
  await user.type(
    within(chat).getByRole("textbox", { name: "Message" }),
    "Keep my draft"
  )
  await user.click(within(chat).getByRole("button", { name: "Close chat" }))
  await waitFor(() =>
    expect(screen.queryByRole("dialog", { name: "Chat" })).toBeNull()
  )
  await waitFor(() => expect(document.activeElement).toBe(trigger))

  await user.click(trigger)
  const reopened = await screen.findByRole("dialog", { name: "Chat" })
  expect(
    within(reopened).getByRole("textbox", { name: "Message" }).textContent
  ).toBe("Keep my draft")
})

test("desktop chat opens from the right and keeps participant details usable", async () => {
  const user = userEvent.setup()
  const query = window.matchMedia.bind(window)
  const viewport = vi
    .spyOn(window, "matchMedia")
    .mockImplementation((value) => ({
      ...query(value),
      matches: value === "(min-width: 48rem)",
    }))
  try {
    render(<ConversationInboxDrawer />)
    await user.click(screen.getByRole("button", { name: "Open chat" }))
    const chat = await screen.findByRole("dialog", { name: "Chat" })
    expect(chat.getAttribute("data-swipe-direction")).toBe("right")

    await user.click(within(chat).getByRole("button", { name: "Participants" }))
    const participants = await screen.findByRole("dialog", {
      name: "Participants",
    })
    expect(
      within(participants).getByRole("list", { name: "Active participants" })
    ).toBeTruthy()
    await user.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("dialog", { name: "Participants" })).toBeNull()
    )
    expect(screen.getByRole("dialog", { name: "Chat" })).toBeTruthy()
  } finally {
    viewport.mockRestore()
  }
})
