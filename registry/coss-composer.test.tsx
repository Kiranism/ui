import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test, vi } from "vitest"

import { Composer } from "@/registry/components/composer"
import AsyncMentions from "@/registry/variations/composer/composer-async-mentions"
import ContinuousMentions from "@/registry/variations/composer/composer-continuous-mentions"
import CustomSuggestions from "@/registry/variations/composer/composer-custom-suggestions"
import DrawerComposer from "@/registry/variations/composer/composer-drawer-footer"
import EmojiComposer from "@/registry/variations/composer/composer-emoji-suggestions"
import LeadingTriggerButtons from "@/registry/variations/composer/composer-leading-trigger-buttons"
import TypedChips from "@/registry/variations/composer/composer-typed-chips"

test("a native composer sends structured text and files, then resets the draft", async () => {
  const onSend = vi.fn()
  const user = userEvent.setup()
  const { container } = render(
    <Composer native attachment="paperclip" onSend={onSend} />
  )

  const draft = screen.getByRole("textbox", { name: "Message" })
  const file = new File(["notes"], "notes.txt", { type: "text/plain" })
  const input = container.querySelector<HTMLInputElement>('input[type="file"]')!
  fireEvent.change(input, { target: { files: [file] } })
  await user.type(draft, "Here are the notes")
  await user.click(screen.getByRole("button", { name: "Send message" }))

  expect(onSend).toHaveBeenCalledExactlyOnceWith({
    text: "Here are the notes",
    content: ["Here are the notes"],
    files: [file],
  })
  expect((draft as HTMLTextAreaElement).value).toBe("")
  expect(screen.queryByText("notes.txt")).toBeNull()
})

test("Enter sends a native draft while Shift+Enter keeps the line break", async () => {
  const onSend = vi.fn()
  const user = userEvent.setup()
  render(<Composer native onSend={onSend} />)

  await user.type(
    screen.getByRole("textbox", { name: "Message" }),
    "First{Shift>}{Enter}{/Shift}Second{Enter}"
  )
  expect(onSend).toHaveBeenCalledExactlyOnceWith({
    text: "First\nSecond",
    content: ["First\nSecond"],
    files: [],
  })
})

test("typing a colon inserts an emoji as text rather than as a removable token", async () => {
  const user = userEvent.setup()
  render(<EmojiComposer />)

  const draft = screen.getByRole("textbox", { name: "Message" })
  await user.type(draft, ":thu")
  await user.click(await screen.findByRole("option", { name: /thumbsup/ }))
  expect(draft.textContent).toContain("👍")
  expect(draft.querySelector("[data-token-type]")).toBeNull()
  await user.click(screen.getByRole("button", { name: "Send message" }))
  expect(screen.getByText("Sent: 👍")).toBeTruthy()
})

test("a custom suggestion matches an accented name and shows the person's team", async () => {
  const user = userEvent.setup()
  render(<CustomSuggestions />)

  await user.type(screen.getByRole("textbox", { name: "Message" }), "@alex")
  const choice = await screen.findByRole("option", { name: /Álex Morgan/ })
  expect(within(choice).getByText("Design")).toBeTruthy()
})

test("the async mention lookup resolves results for the latest query", async () => {
  const user = userEvent.setup()
  render(<AsyncMentions />)

  await user.type(screen.getByRole("textbox", { name: "Message" }), "@de")
  expect(await screen.findByText("Searching…")).toBeTruthy()
  await user.keyboard("{Backspace}{Backspace}engi")
  expect(await screen.findByRole("option", { name: /Sam Rivera/ })).toBeTruthy()
  expect(screen.queryByRole("option", { name: /Álex Morgan/ })).toBeNull()
})

test("leading buttons invoke mention and action suggestions at the editor caret", async () => {
  const user = userEvent.setup()
  render(<LeadingTriggerButtons />)

  await user.click(screen.getByRole("button", { name: "Mention a person" }))
  expect(
    await screen.findByRole("option", { name: /Alex Morgan/ })
  ).toBeTruthy()
  await user.keyboard("{Escape}{Backspace}")
  await user.click(
    screen.getByRole("button", { name: "Insert a slash action" })
  )
  expect(await screen.findByRole("option", { name: "Summarize" })).toBeTruthy()
})

test("a team suggestion inserts a removable team token", async () => {
  const user = userEvent.setup()
  const { container } = render(<TypedChips />)

  await user.type(screen.getByRole("textbox", { name: "Message" }), "@design")
  await user.click(await screen.findByRole("option", { name: "Design team" }))
  const remove = container.querySelector<HTMLElement>(
    '[data-slot=token-input-token-remove][aria-label="Remove Design team"]'
  )!
  expect(
    container.querySelector(
      '[data-token-type="team"], [data-kind="team"], [data-type="team"]'
    )
  ).toBeTruthy()
  await user.click(remove)
  expect(container.querySelector('[data-token-type="team"]')).toBeNull()
})

test("Shift+Enter inserts a mention and leaves the list available for a second pick", async () => {
  const user = userEvent.setup()
  render(<ContinuousMentions />)

  const draft = screen.getByRole("textbox", { name: "Message" })
  await user.type(draft, "@")
  expect(
    await screen.findByRole("option", { name: /Alex Morgan/ })
  ).toBeTruthy()
  await user.keyboard("{Shift>}{Enter}{/Shift}")
  expect(await screen.findByLabelText("Remove @Alex Morgan")).toBeTruthy()
  await user.click(await screen.findByRole("option", { name: /Sam Rivera/ }))
  expect(await screen.findByLabelText("Remove @Sam Rivera")).toBeTruthy()
  await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull())
})

test("Shift-click adds a mention and reopens the list with the same query", async () => {
  const user = userEvent.setup()
  render(<ContinuousMentions />)

  await user.type(screen.getByRole("textbox", { name: "Message" }), "@al")
  const choice = await screen.findByRole("option", { name: /Alex Morgan/ })
  fireEvent.click(choice, { shiftKey: true })
  expect(await screen.findByLabelText("Remove @Alex Morgan")).toBeTruthy()
  expect(
    await screen.findByRole("option", { name: /Alex Morgan/ })
  ).toBeTruthy()
  expect(screen.queryByRole("option", { name: /Sam Rivera/ })).toBeNull()
})

test("the pinned drawer composer sends into the independently scrolling log", async () => {
  const user = userEvent.setup()
  render(<DrawerComposer />)

  await user.click(screen.getByRole("button", { name: "Open composer drawer" }))
  const panel = await screen.findByRole("dialog", { name: "Project chat" })
  const log = within(panel).getByRole("log")
  const composer = within(panel).getByRole("form", { name: "Message composer" })
  expect(log.contains(composer)).toBe(false)
  await user.type(
    within(composer).getByRole("textbox", { name: "Message" }),
    "Ready for review"
  )
  await user.click(
    within(composer).getByRole("button", { name: "Send message" })
  )
  expect(within(log).getByText("Ready for review")).toBeTruthy()
})

test("Escape removes the continuation query while preserving the inserted mention", async () => {
  const user = userEvent.setup()
  render(<ContinuousMentions />)

  const draft = screen.getByRole("textbox", { name: "Message" })
  await user.type(draft, "@al")
  expect(
    await screen.findByRole("option", { name: /Alex Morgan/ })
  ).toBeTruthy()
  await user.keyboard("{Shift>}{Enter}{/Shift}")
  expect(
    await screen.findByRole("option", { name: /Alex Morgan/ })
  ).toBeTruthy()
  await user.keyboard("{Escape}")

  await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull())
  await user.click(screen.getByRole("button", { name: "Send message" }))
  expect(screen.getByText("Sent: @Alex Morgan")).toBeTruthy()
})
