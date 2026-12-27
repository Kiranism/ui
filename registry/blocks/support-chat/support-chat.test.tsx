import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test, vi } from "vitest"

import SupportChatBlock, { SupportChat } from "./support-chat"

test("retries a failed quoted reply with the original message ID", async () => {
  const user = userEvent.setup()
  const onSend = vi
    .fn()
    .mockRejectedValueOnce(new Error("Offline"))
    .mockResolvedValueOnce(undefined)
  render(<SupportChat onSend={onSend} />)

  await user.click(screen.getByRole("button", { name: "Reply to message 2" }))
  await user.type(
    screen.getByRole("textbox", { name: "Message support" }),
    "Thanks!"
  )
  await user.click(screen.getByRole("button", { name: "Send" }))
  await user.click(
    await screen.findByRole("button", { name: "Retry message 3" })
  )

  expect(await screen.findByText("Delivered")).toBeTruthy()
  expect(onSend).toHaveBeenCalledTimes(2)
  expect(onSend.mock.calls[0]?.[0]).toMatchObject({
    text: "Thanks!",
    replyTo: "answer",
  })
  expect(onSend.mock.calls[1]?.[0]).toEqual(onSend.mock.calls[0]?.[0])
})

test("keeps the conversation when the panel closes and reopens", async () => {
  const user = userEvent.setup()
  render(<SupportChatBlock />)

  await user.click(screen.getByRole("button", { name: "Open support chat" }))
  await user.type(
    await screen.findByRole("textbox", { name: "Message support" }),
    "One more thing"
  )
  await user.click(screen.getByRole("button", { name: "Send" }))
  await user.click(screen.getByRole("button", { name: "Close" }))
  await user.click(
    await screen.findByRole("button", { name: "Open support chat" })
  )

  expect(await screen.findByText("One more thing")).toBeTruthy()
})
