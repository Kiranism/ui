import { render, screen, waitFor, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test } from "vitest"

import ConversationInboxDemo from "@/registry/examples/conversation-inbox-demo"

async function select(
  user: ReturnType<typeof userEvent.setup>,
  label: string,
  option: string
) {
  await user.click(screen.getByRole("combobox", { name: label }))
  await user.click(await screen.findByRole("option", { name: option }))
}

test("the delivery preview shows all five statuses and retries the same message after reconnecting", async () => {
  const user = userEvent.setup()
  render(<ConversationInboxDemo />)
  await select(user, "Conversation preview scenario", "Delivery and retry")
  const log = within(
    screen.getByRole("log", { name: "Review coordination history" })
  )
  for (const label of [
    "Sending…",
    "Sent",
    "Delivered",
    "Read",
    "Failed to send",
  ]) {
    expect(log.getByText(label)).toBeTruthy()
  }

  const failed = log.getByRole("article", { name: "You, message 5" })
  const id = failed.getAttribute("data-message-id")
  await select(user, "Connection preview status", "Offline")
  expect(
    within(failed).getByRole<HTMLButtonElement>("button", { name: /retry/i })
      .disabled
  ).toBe(true)
  await user.click(screen.getByRole("button", { name: "Reconnect" }))
  expect(await screen.findByText(/Reconnecting…/)).toBeTruthy()
  const retry = within(failed).getByRole<HTMLButtonElement>("button", {
    name: /retry/i,
  })
  await waitFor(() => expect(retry.disabled).toBe(false))
  await user.click(retry)
  expect(await within(failed).findByText("Delivered")).toBeTruthy()
  expect(
    await within(failed).findByText("Read", {}, { timeout: 2200 })
  ).toBeTruthy()
  expect(failed.getAttribute("data-message-id")).toBe(id)
  expect(log.getAllByText("Can we meet at two?")).toHaveLength(1)
})

test("the responsive drawer receives a live message during the unread scenario", async () => {
  const user = userEvent.setup()
  render(<ConversationInboxDemo />)
  await select(user, "Conversation preview scenario", "Unread messages")
  await select(user, "Chat presentation", "Responsive drawer")
  await user.click(screen.getByRole("button", { name: "Open chat" }))
  const drawer = await screen.findByRole("dialog", { name: "Chat" })
  const log = within(
    await within(drawer).findByRole("log", { name: "Launch handoff history" })
  )
  expect(log.getByText("4 unread messages")).toBeTruthy()
  expect(
    await log.findByText(
      "The revised walkthrough is ready.",
      {},
      { timeout: 2600 }
    )
  ).toBeTruthy()
  expect(log.getByText("5 unread messages")).toBeTruthy()
})

test("the composed preview exposes all pinned Chat showcase scenarios", async () => {
  const user = userEvent.setup()
  render(<ConversationInboxDemo />)
  await user.click(
    screen.getByRole("combobox", { name: "Conversation preview scenario" })
  )
  const expected = [
    "Inbox",
    "Long message",
    "Pinned message",
    "Someone typing",
    "Multiple people typing",
    "First message",
    "Loading history",
    "History error",
    "Disconnected",
    "Access lost",
    "Removed",
    "Banned",
    "Left chat",
    "Unread messages",
    "Delivery and retry",
  ]
  const options = await screen.findAllByRole("option")
  expect(options.map((option) => option.textContent)).toEqual(expected)
})

test("sending a message in the conversation preview produces a reply and read receipt", async () => {
  const user = userEvent.setup()
  render(<ConversationInboxDemo />)
  const inbox = screen.getByRole("region", { name: "Conversation inbox" })
  await user.type(
    within(inbox).getByRole("textbox", { name: "Message" }),
    "The review is ready."
  )
  await user.click(within(inbox).getByRole("button", { name: "Send message" }))

  expect(await within(inbox).findByText("Maya Chen is typing…")).toBeTruthy()
  const log = within(inbox).getByRole("log", { name: "Maya Chen history" })
  expect(
    await within(log).findByText(
      "Thanks for the update. I’ll review it before the next handoff.",
      {},
      { timeout: 2600 }
    )
  ).toBeTruthy()
  const sentMessage = within(log)
    .getAllByRole("article")
    .find((row) => within(row).queryByText("The review is ready."))
  expect(sentMessage).toBeTruthy()
  expect(within(sentMessage!).getByText("Read")).toBeTruthy()
})
