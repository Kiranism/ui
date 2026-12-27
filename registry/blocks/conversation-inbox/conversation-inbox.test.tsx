import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test, vi } from "vitest"

import {
  ConversationInbox,
  type Conversation,
  type ConversationMessage,
} from "./conversation-inbox"

test("an invited user joins, focuses the composer, and sends their first message", async () => {
  const user = userEvent.setup()
  const onSend = vi.fn()
  render(
    <ConversationInbox
      initialConversations={[
        {
          id: "workshop",
          name: "Workshop",
          kind: "group",
          access: "invited",
          members: [{ id: "host", name: "Sam", role: "owner" }],
          messages: [],
        },
      ]}
      onSend={onSend}
    />
  )

  expect(screen.queryByRole("log")).toBeNull()
  expect(screen.queryByRole("textbox", { name: "Message" })).toBeNull()
  await user.click(screen.getByRole("button", { name: "Join chat" }))

  expect(screen.getByText("Send the first message.")).toBeTruthy()
  const editor = screen.getByRole("textbox", { name: "Message" })
  await waitFor(() => expect(document.activeElement).toBe(editor))
  await user.type(editor, "Hello, everyone!")
  await user.click(screen.getByRole("button", { name: "Send message" }))
  await waitFor(() =>
    expect(onSend).toHaveBeenCalledWith(
      expect.objectContaining({
        conversationId: "workshop",
        message: expect.objectContaining({
          senderId: "me",
          body: "Hello, everyone!",
        }),
      })
    )
  )
})

test("leaving requires confirmation and rejoining restores the conversation", async () => {
  const user = userEvent.setup()
  render(<ConversationInbox />)
  await user.click(screen.getByRole("button", { name: "Studio team" }))
  const leave = screen.getByRole("button", { name: "Leave chat" })
  await user.click(leave)
  const confirmation = await screen.findByRole("alertdialog", {
    name: "Leave this chat?",
  })
  await user.click(within(confirmation).getByRole("button", { name: "Cancel" }))
  await waitFor(() => expect(document.activeElement).toBe(leave))
  expect(screen.getByRole("log", { name: "Studio team history" })).toBeTruthy()

  await user.click(leave)
  await user.click(
    within(await screen.findByRole("alertdialog")).getByRole("button", {
      name: "Leave chat",
    })
  )
  expect(await screen.findByText("You left this chat")).toBeTruthy()
  expect(screen.queryByRole("log")).toBeNull()
  await user.click(screen.getByRole("button", { name: "Rejoin chat" }))
  expect(screen.getByRole("log", { name: "Studio team history" })).toBeTruthy()
})

test.each([
  ["access-lost", "This conversation is no longer available", false],
  ["removed", "You were removed from this chat", true],
  ["banned", "You were banned from this chat", false],
] as const)(
  "%s has its own state and hides history and participant controls",
  async (access, title, canRejoin) => {
    const user = userEvent.setup()
    const blocked: Conversation = {
      id: "blocked",
      name: "Private group",
      kind: "group",
      access,
      members: [{ id: "host", name: "Sam", role: "owner" }],
      messages: [
        {
          id: "notes",
          senderId: "host",
          sentAt: "2026-12-18T09:00:00Z",
          body: "Private launch notes",
        },
      ],
      pinnedId: "notes",
      unreadFromId: "notes",
    }
    render(<ConversationInbox initialConversations={[blocked]} />)
    expect(screen.getByRole("heading", { name: title })).toBeTruthy()
    expect(screen.queryByText("Private launch notes")).toBeNull()
    expect(screen.queryByRole("button", { name: "Participants" })).toBeNull()
    expect(screen.queryByLabelText("1 unread")).toBeNull()
    const rejoin = screen.queryByRole("button", { name: "Rejoin chat" })
    if (canRejoin) {
      expect(rejoin).toBeTruthy()
      await user.click(rejoin!)
      expect(
        within(screen.getByRole("log")).getByText("Private launch notes")
      ).toBeTruthy()
    } else {
      expect(rejoin).toBeNull()
    }
  }
)

test("offline and reconnecting preserve the draft and suspend sending until online", async () => {
  const user = userEvent.setup()
  const onSend = vi.fn()
  const { rerender } = render(<ConversationInbox onSend={onSend} />)
  const editor = screen.getByRole("textbox", { name: "Message" })
  await user.type(editor, "Draft while offline")

  rerender(<ConversationInbox onSend={onSend} connection="offline" />)
  expect(screen.getByText(/You’re offline/)).toBeTruthy()
  expect(editor.textContent).toBe("Draft while offline")
  const send = screen.getByRole<HTMLButtonElement>("button", {
    name: "Send message",
  })
  expect(send.disabled).toBe(true)
  await user.click(send)
  expect(onSend).not.toHaveBeenCalled()

  rerender(<ConversationInbox onSend={onSend} connection="reconnecting" />)
  expect(screen.getByText(/Reconnecting…/)).toBeTruthy()
  expect(send.disabled).toBe(true)

  rerender(<ConversationInbox onSend={onSend} />)
  expect(send.disabled).toBe(false)
  await user.click(send)
  expect(onSend).toHaveBeenCalledOnce()
})

test("switching between direct and group conversations preserves each thread", async () => {
  const user = userEvent.setup()
  render(<ConversationInbox />)
  expect(screen.getByText("Direct message")).toBeTruthy()
  expect(screen.getByRole("log", { name: "Maya Chen history" })).toBeTruthy()

  await user.click(screen.getByRole("button", { name: "Studio team" }))
  expect(screen.getByText("Group conversation")).toBeTruthy()
  expect(screen.getByRole("log", { name: "Studio team history" })).toBeTruthy()

  await user.click(screen.getByRole("button", { name: /Maya Chen/ }))
  expect(
    within(screen.getByRole("log", { name: "Maya Chen history" })).getByText(
      /The handoff checklist is ready/
    )
  ).toBeTruthy()
})

test("picking and removing a reaction updates the roster for that message", async () => {
  const user = userEvent.setup()
  render(<ConversationInbox />)

  const row = screen.getByRole("article", { name: "You, message 2" })
  await user.click(within(row).getByRole("button", { name: /React to/ }))
  const picker = await screen.findByRole("dialog", {
    name: "Choose a reaction",
  })
  await user.click(within(picker).getByRole("button", { name: "Thumbs up" }))

  const reaction = within(row).getByRole("button", {
    name: /Thumbs up reaction/,
  })
  expect(reaction.getAttribute("aria-pressed")).toBe("true")
  await user.click(
    within(row).getByRole("button", { name: /View thumbs up reactions/ })
  )
  const roster = await screen.findByRole("dialog", {
    name: "People who reacted",
  })
  expect(within(roster).getByText("Maya Chen")).toBeTruthy()
  expect(within(roster).getByText("You")).toBeTruthy()

  await user.keyboard("{Escape}")
  await user.click(reaction)
  expect(reaction.getAttribute("aria-pressed")).toBe("false")
})

test("receipt events update the open message details by recipient without regressing earlier read state", async () => {
  const user = userEvent.setup()
  const { rerender } = render(<ConversationInbox />)
  await user.click(screen.getByRole("button", { name: "Studio team" }))
  await user.click(
    screen.getByRole("button", { name: "Message info for You, message 2" })
  )

  const info = await screen.findByRole("dialog", { name: "Message info" })
  expect(
    within(within(info).getByRole("region", { name: "Read by" })).getByText(
      "Maya Chen"
    )
  ).toBeTruthy()
  expect(
    within(
      within(info).getByRole("region", { name: "Delivered to" })
    ).getByText("Alex Rivera")
  ).toBeTruthy()
  expect(
    within(
      within(info).getByRole("region", { name: "Pending delivery" })
    ).getByText("Jordan Lee")
  ).toBeTruthy()

  rerender(
    <ConversationInbox
      deliveryEvents={[
        {
          conversationId: "studio",
          messageId: "feedback",
          memberId: "alex",
          readAt: "2026-12-15T09:53:00Z",
        },
        {
          conversationId: "studio",
          messageId: "feedback",
          memberId: "alex",
          deliveredAt: "2026-12-15T09:55:00Z",
        },
      ]}
    />
  )

  const readers = within(info).getByRole("region", { name: "Read by" })
  expect(within(readers).getByText("Alex Rivera")).toBeTruthy()
  expect(within(readers).getByText("Maya Chen")).toBeTruthy()
  expect(
    within(info).queryByRole("region", { name: "Delivered to" })
  ).toBeNull()
})

test("pin, copy and confirmed deletion apply to the selected message", async () => {
  const user = userEvent.setup()
  render(<ConversationInbox />)
  const row = screen.getByRole("article", { name: "You, message 2" })
  const actions = within(row).getByRole("button", { name: /More actions/ })
  const pinned = screen.getByRole<HTMLAnchorElement>("link", {
    name: "Jump to pinned message",
  })
  expect(decodeURIComponent(pinned.hash.slice(1))).toBe(row.id)

  await user.click(actions)
  await user.click(
    await screen.findByRole("menuitem", { name: "Unpin message" })
  )
  expect(
    screen.queryByRole("link", { name: "Jump to pinned message" })
  ).toBeNull()

  await user.click(actions)
  await user.click(await screen.findByRole("menuitem", { name: "Pin message" }))
  expect(
    screen.getByRole("link", { name: "Jump to pinned message" })
  ).toBeTruthy()

  await user.click(actions)
  await user.click(await screen.findByRole("menuitem", { name: "Copy text" }))
  expect(await screen.findByText("Message copied.")).toBeTruthy()
  expect(await navigator.clipboard.readText()).toContain(
    "The handoff checklist is ready"
  )

  await user.click(actions)
  await user.click(
    await screen.findByRole("menuitem", { name: "Delete message" })
  )
  const confirmation = await screen.findByRole("alertdialog", {
    name: "Delete this message?",
  })
  await user.click(within(confirmation).getByRole("button", { name: "Cancel" }))
  expect(within(row).getByText(/The handoff checklist is ready/)).toBeTruthy()

  await user.click(actions)
  await user.click(
    await screen.findByRole("menuitem", { name: "Delete message" })
  )
  const secondConfirmation = await screen.findByRole("alertdialog", {
    name: "Delete this message?",
  })
  await user.click(
    within(secondConfirmation).getByRole("button", { name: "Delete message" })
  )
  expect(await within(row).findByText("Message deleted")).toBeTruthy()
  expect(
    screen.queryByRole("link", { name: "Jump to pinned message" })
  ).toBeNull()
})

test("retry preserves the original message and the quote links to its source", async () => {
  const send = vi
    .fn()
    .mockRejectedValueOnce(new Error("Offline"))
    .mockResolvedValueOnce(undefined)
  const user = userEvent.setup()
  render(<ConversationInbox onSend={send} />)

  const original = screen.getByRole("article", { name: "Maya Chen, message 3" })
  await user.click(within(original).getByRole("button", { name: /Reply to/ }))
  const composer = screen.getByRole("form", { name: "Message composer" })
  await user.type(
    within(composer).getByRole("textbox", { name: "Message" }),
    "That time works."
  )
  await user.click(
    within(composer).getByRole("button", { name: "Send message" })
  )

  expect(await screen.findByText("Failed to send")).toBeTruthy()
  const outgoing = screen.getByRole("article", { name: "You, message 4" })
  expect(
    decodeURIComponent(
      within(outgoing)
        .getByRole<HTMLAnchorElement>("link", {
          name: /I reserved 20 minutes/,
        })
        .hash.slice(1)
    )
  ).toBe(original.id)
  await user.click(within(outgoing).getByRole("button", { name: /Retry/ }))

  await waitFor(() => expect(send).toHaveBeenCalledTimes(2))
  expect(send.mock.calls[0][0].message.id).toBe(
    send.mock.calls[1][0].message.id
  )
  expect(send.mock.calls[1][0].message.replyTo).toBe("calendar")
  expect(within(outgoing).getByText("Sent")).toBeTruthy()
  expect(screen.getAllByText("That time works.")).toHaveLength(1)
})

test("an owner can ban and unban a group member through the participant panel", async () => {
  const user = userEvent.setup()
  render(<ConversationInbox />)

  await user.click(screen.getByRole("button", { name: "Studio team" }))
  await user.click(screen.getByRole("button", { name: "Participants" }))
  const participants = await screen.findByRole("dialog", {
    name: "Participants",
  })
  const active = within(participants).getByRole("list", {
    name: "Active participants",
  })
  await user.click(
    within(active).getByRole("button", { name: "Actions for Alex Rivera" })
  )
  await user.click(
    await screen.findByRole("menuitem", { name: "Ban participant" })
  )
  const confirmation = await screen.findByRole("alertdialog", {
    name: "Ban Alex Rivera?",
  })
  await user.click(
    within(confirmation).getByRole("button", { name: "Ban participant" })
  )

  const unban = await within(participants).findByRole("button", {
    name: "Unban Alex Rivera",
  })
  expect(within(active).queryByText("Alex Rivera")).toBeNull()
  await user.click(unban)
  expect(within(active).getByText("Alex Rivera")).toBeTruthy()
})

test("marking a conversation read updates its marker and reports the last message", async () => {
  const user = userEvent.setup()
  const onRead = vi.fn()
  render(
    <ConversationInbox
      onRead={onRead}
      typingByConversation={{
        "maya-direct": ["maya"],
        studio: ["alex", "jordan"],
      }}
    />
  )

  expect(screen.getByText("1 unread message")).toBeTruthy()
  expect(screen.getByText("Maya Chen is typing…")).toBeTruthy()
  await user.click(screen.getByRole("button", { name: "Mark as read" }))
  expect(onRead).toHaveBeenCalledExactlyOnceWith("maya-direct", "calendar")
  expect(screen.queryByText("1 unread message")).toBeNull()

  await user.click(screen.getByRole("button", { name: "Studio team" }))
  expect(screen.getByText("Alex Rivera, Jordan Lee are typing…")).toBeTruthy()
  await user.click(screen.getByRole("button", { name: "Maya Chen" }))
  expect(screen.queryByText("1 unread message")).toBeNull()
})

test("the inbox opens at the unread marker and releases follow until the reader jumps to latest", async () => {
  const user = userEvent.setup()
  const onRead = vi.fn()
  let receive:
    ((conversationId: string, message: ConversationMessage) => void) | undefined
  let height = 520
  let notifyResize = () => {}
  vi.stubGlobal(
    "ResizeObserver",
    class {
      constructor(callback: () => void) {
        notifyResize = callback
      }
      observe() {}
      disconnect() {}
    }
  )
  const clientHeight = vi
    .spyOn(HTMLElement.prototype, "clientHeight", "get")
    .mockImplementation(function (this: HTMLElement) {
      return this.dataset.slot === "chat-log" ? 120 : 0
    })
  const scrollHeight = vi
    .spyOn(HTMLElement.prototype, "scrollHeight", "get")
    .mockImplementation(function (this: HTMLElement) {
      return this.dataset.slot === "chat-log" ? height : 0
    })
  const rect = vi
    .spyOn(HTMLElement.prototype, "getBoundingClientRect")
    .mockImplementation(function (this: HTMLElement) {
      if (this.id.endsWith("-unread")) {
        return new DOMRect(
          0,
          200 - (this.closest('[data-slot="chat-log"]')?.scrollTop ?? 0),
          200,
          25
        )
      }
      return new DOMRect(0, 0, 260, 120)
    })
  const { unmount } = render(
    <ConversationInbox
      onRead={onRead}
      subscribeToMessages={(listener) => {
        receive = listener
        return () => {}
      }}
    />
  )

  try {
    const log = screen.getByRole("log", { name: "Maya Chen history" })
    expect(log.scrollTop).toBe(200)
    fireEvent.scroll(log)

    function receiveMessage(id: string) {
      height += 40
      act(() =>
        receive?.("maya-direct", {
          id,
          senderId: "maya",
          body: id,
          sentAt: "2026-12-14T15:20:00Z",
        })
      )
      act(notifyResize)
    }
    receiveMessage("First live unread message")
    const jump = await screen.findByRole("button", { name: "2 new messages" })
    expect(log.scrollTop).toBe(200)
    expect(onRead).not.toHaveBeenCalled()

    Object.defineProperty(log, "scrollTo", {
      value: ({ top }: ScrollToOptions) => {
        log.scrollTop = top ?? 0
        fireEvent.scroll(log)
      },
    })
    await user.click(jump)
    await waitFor(() =>
      expect(onRead).toHaveBeenLastCalledWith(
        "maya-direct",
        "First live unread message"
      )
    )
    expect(log.scrollTop).toBe(height - 120)
    expect(screen.queryByRole("button", { name: "Mark as read" })).toBeNull()

    receiveMessage("Read while following")
    await waitFor(() =>
      expect(onRead).toHaveBeenLastCalledWith(
        "maya-direct",
        "Read while following"
      )
    )
    expect(log.scrollTop).toBe(height - 120)
  } finally {
    unmount()
    rect.mockRestore()
    scrollHeight.mockRestore()
    clientHeight.mockRestore()
    vi.unstubAllGlobals()
  }
})

test("reply lifts the expanded source, keeps the draft, and restores the original action on cancel", async () => {
  const user = userEvent.setup()
  const body = "The original message includes important details. "
    .repeat(10)
    .trim()
  render(
    <ConversationInbox
      initialConversations={[
        {
          id: "feedback",
          name: "Feedback",
          kind: "direct",
          members: [{ id: "sam", name: "Sam", role: "member" }],
          messages: [
            { id: "a", body, senderId: "sam", sentAt: "2026-12-14T15:20:00Z" },
          ],
        },
      ]}
    />
  )
  const reply = screen.getByRole("button", { name: "Reply to Sam, message 1" })
  await user.click(screen.getByRole("button", { name: "Read more" }))
  await user.click(reply)
  const preview = screen.getByRole("region", { name: "Reply preview" })
  expect(within(preview).getByText(body)).toBeTruthy()
  expect(screen.queryByRole("log")).toBeNull()
  const editor = screen.getByRole("textbox", { name: "Message" })
  expect(document.activeElement).toBe(editor)
  await user.type(editor, "A reply draft")
  await user.click(
    within(preview).getByRole("button", { name: "Cancel reply" })
  )

  await waitFor(() => expect(document.activeElement).toBe(reply))
  expect(screen.queryByRole("region", { name: "Reply preview" })).toBeNull()
  expect(screen.getByRole("log")).toBeTruthy()
  expect(editor.textContent).toBe("A reply draft")

  await user.click(reply)
  await user.keyboard("{Escape}")
  expect(screen.queryByRole("region", { name: "Reply preview" })).toBeNull()
  expect(editor.textContent).toBe("A reply draft")
})

test("live arrivals extend unread state and duplicate events keep the first message", async () => {
  let receive:
    ((conversationId: string, message: ConversationMessage) => void) | undefined
  const unsubscribe = vi.fn()
  const onRead = vi.fn()
  const user = userEvent.setup()
  const { unmount } = render(
    <ConversationInbox
      onRead={onRead}
      subscribeToMessages={(listener) => {
        receive = listener
        return unsubscribe
      }}
    />
  )
  await user.click(screen.getByRole("button", { name: "Mark as read" }))

  const message = {
    id: "arrival",
    senderId: "maya",
    body: "The agenda is ready.",
    sentAt: "2026-12-15T09:53:00Z",
  }
  act(() => {
    receive?.("maya-direct", message)
    receive?.("maya-direct", {
      ...message,
      body: "This duplicate should be ignored.",
    })
  })

  expect(screen.getByText(message.body)).toBeTruthy()
  expect(screen.queryByText("This duplicate should be ignored.")).toBeNull()
  expect(screen.getByText("1 unread message")).toBeTruthy()
  await user.click(screen.getByRole("button", { name: "Mark as read" }))
  expect(onRead).toHaveBeenLastCalledWith("maya-direct", "arrival")
  unmount()
  expect(unsubscribe).toHaveBeenCalledOnce()
})

test("message groups break at unread dividers, deleted messages, authors, and dates", () => {
  const senderIds = ["sam", "sam", "sam", "sam", "lee", "lee", "lee", "lee"]
  const messages = senderIds.map((senderId, index) => ({
    id: `m-${index}`,
    senderId,
    sentAt: `2026-12-${index === 7 ? "19" : "18"}T09:00:00Z`,
    body: `Message ${index + 1}`,
    deleted: index === 5,
  }))
  render(
    <ConversationInbox
      initialConversations={[
        {
          id: "grouped",
          name: "Grouping",
          kind: "group",
          members: [
            { id: "sam", name: "Sam", role: "owner" },
            { id: "lee", name: "Lee", role: "member" },
          ],
          messages,
          unreadFromId: "m-2",
        },
      ]}
    />
  )

  const rows = screen.getAllByRole("article")
  expect(rows.map((row) => row.hasAttribute("data-grouped"))).toEqual([
    false,
    true,
    false,
    true,
    false,
    false,
    false,
    false,
  ])
  expect(
    within(rows[1]).getByRole("button", { name: "Reply to Sam, message 2" })
  ).toBeTruthy()
})

test("pinned and quoted links navigate to native fragments and briefly highlight messages", async () => {
  const user = userEvent.setup()
  const originalUrl = window.location.href
  render(<ConversationInbox />)
  const log = screen.getByRole("log", { name: "Maya Chen history" })
  const pinned = screen.getByRole<HTMLAnchorElement>("link", {
    name: "Jump to pinned message",
  })
  const handoff = within(log).getByRole("article", { name: "You, message 2" })
  const source = within(log).getByRole("article", {
    name: "Maya Chen, message 1",
  })

  try {
    expect(decodeURIComponent(pinned.hash.slice(1))).toBe(handoff.id)
    await user.click(pinned)
    await waitFor(() =>
      expect(decodeURIComponent(window.location.hash.slice(1))).toBe(handoff.id)
    )
    expect(handoff.getAttribute("data-highlighted")).toBe("true")

    await user.click(
      within(handoff).getByRole("link", { name: /onboarding feedback/i })
    )
    await waitFor(() =>
      expect(decodeURIComponent(window.location.hash.slice(1))).toBe(source.id)
    )
    expect(source.getAttribute("data-highlighted")).toBe("true")
    expect(handoff.hasAttribute("data-highlighted")).toBe(false)
    await waitFor(
      () => expect(source.hasAttribute("data-highlighted")).toBe(false),
      { timeout: 1800 }
    )
  } finally {
    window.history.replaceState(null, "", originalUrl)
  }
})

test("history loading and retry keep the draft while the message list is unavailable", async () => {
  const user = userEvent.setup()
  const onRetryHistory = vi.fn()
  const { rerender } = render(
    <ConversationInbox onRetryHistory={onRetryHistory} />
  )
  const input = screen.getByRole("textbox", { name: "Message" })
  await user.type(input, "Draft during reload")

  rerender(
    <ConversationInbox
      historyByConversation={{ "maya-direct": "loading" }}
      onRetryHistory={onRetryHistory}
    />
  )
  expect(screen.getByText("Loading conversation…")).toBeTruthy()
  expect(screen.queryByRole("log")).toBeNull()
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: "Send message" })
      .disabled
  ).toBe(true)
  expect(input.textContent).toBe("Draft during reload")

  rerender(
    <ConversationInbox
      historyByConversation={{ "maya-direct": "error" }}
      onRetryHistory={onRetryHistory}
    />
  )
  expect(screen.getByRole("alert").textContent).toBe(
    "Couldn’t load the conversation"
  )
  await user.click(screen.getByRole("button", { name: "Try again" }))
  expect(onRetryHistory).toHaveBeenCalledExactlyOnceWith("maya-direct")

  rerender(<ConversationInbox onRetryHistory={onRetryHistory} />)
  expect(screen.getByRole("log", { name: "Maya Chen history" })).toBeTruthy()
  expect(input.textContent).toBe("Draft during reload")
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: "Send message" })
      .disabled
  ).toBe(false)
})

test("the composer finds an emoji by keyword and sends it as plain text", async () => {
  const user = userEvent.setup()
  const onSend = vi.fn()
  render(<ConversationInbox onSend={onSend} />)
  await user.type(
    screen.getByRole("textbox", { name: "Message" }),
    "Great work :party"
  )
  await user.click(await screen.findByRole("option", { name: /tada/i }))
  await user.click(screen.getByRole("button", { name: "Send message" }))

  expect(onSend).toHaveBeenCalledWith(
    expect.objectContaining({
      message: expect.objectContaining({
        body: "Great work 🎉",
        content: [expect.stringContaining("🎉")],
      }),
    })
  )
  expect(
    within(screen.getByRole("log")).getByText("Great work 🎉")
  ).toBeTruthy()
})

test("inbox emoji shortcuts insert the first suggestion with Enter", async () => {
  const user = userEvent.setup()
  const onSend = vi.fn()
  render(<ConversationInbox onSend={onSend} />)
  const input = screen.getByRole("textbox", { name: "Message" })
  for (const [query, emoji] of [
    ["party", "🎉"],
    ["APPROVED", "👍"],
    ["deploy", "🚀"],
    ["white_check_mark", "✅"],
  ]) {
    await user.type(input, `:${query}`)
    await screen.findByRole("option", { name: new RegExp(emoji) })
    await user.keyboard("{Enter}")
    expect(input.textContent).toContain(emoji)
  }
  expect(onSend).not.toHaveBeenCalled()
})

test("the touch composer uses Enter for a new line and keeps the send button available", async () => {
  const user = userEvent.setup()
  const onSend = vi.fn()
  const matchMedia = window.matchMedia.bind(window)
  const pointer = vi
    .spyOn(window, "matchMedia")
    .mockImplementation((query) => ({
      ...matchMedia(query),
      matches: query === "(pointer: coarse)",
    }))
  try {
    render(<ConversationInbox onSend={onSend} />)
    await user.type(
      screen.getByRole("textbox", { name: "Message" }),
      "First line{Enter}Second line"
    )
    expect(onSend).not.toHaveBeenCalled()
    expect(screen.queryByText(/Shift\+Enter for a new line/)).toBeNull()
    await user.click(screen.getByRole("button", { name: "Send message" }))
    expect(onSend).toHaveBeenCalledWith(
      expect.objectContaining({
        message: expect.objectContaining({ body: "First line\nSecond line" }),
      })
    )
  } finally {
    pointer.mockRestore()
  }
})
