import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test, vi } from "vitest"

import ContextMenu from "@/registry/variations/context-menu/context-menu-basic"
import ContextLinks from "@/registry/variations/context-menu/context-menu-links"
import ContextSwitches from "@/registry/variations/context-menu/context-menu-switches"
import DrawerBottom from "@/registry/variations/drawer/drawer-bottom"
import DrawerInset from "@/registry/variations/drawer/drawer-inset-positions"
import DrawerNested from "@/registry/variations/drawer/drawer-nested-inset"
import DrawerProfile from "@/registry/variations/drawer/drawer-responsive-profile"
import DrawerMenu from "@/registry/variations/drawer/drawer-responsive-actions"
import DrawerEdge from "@/registry/variations/drawer/drawer-edge-swipe"
import DrawerChat from "@/registry/variations/drawer/drawer-chat-keyboard"
import HoverMenu from "@/registry/variations/menu/menu-hover"
import NestedMenu from "@/registry/variations/menu/menu-nested"

// The non-modal drawer uses Web Animations to hold visual-viewport dimming.
if (!Element.prototype.animate) {
  Object.defineProperty(Element.prototype, "animate", {
    configurable: true,
    value: () => ({ pause() {}, cancel() {}, currentTime: 0 }),
  })
}

function useMobileViewport() {
  vi.stubGlobal(
    "matchMedia",
    vi.fn((media: string) => ({
      media,
      matches: media === "(max-width: 767px)",
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }))
  )
}

test("a bottom drawer closes by its button and restores focus to the trigger", async () => {
  const user = userEvent.setup()
  render(<DrawerBottom />)

  const trigger = screen.getByRole("button", { name: "Open drawer" })
  await user.click(trigger)
  const drawer = await screen.findByRole("dialog", { name: "Notifications" })
  expect(within(drawer).getByRole("button", { name: "Resize" })).toBeTruthy()
  await user.click(within(drawer).getByRole("button", { name: "Close" }))
  await waitFor(() =>
    expect(screen.queryByRole("dialog", { name: "Notifications" })).toBeNull()
  )
  expect(document.activeElement).toBe(trigger)
})

test("the inset example opens the drawer on the chosen physical edge", async () => {
  const user = userEvent.setup()
  render(<DrawerInset />)

  await user.click(screen.getByRole("button", { name: "Top" }))
  const top = await screen.findByRole("dialog", { name: "Top drawer" })
  expect(top.getAttribute("data-swipe-direction")).toBe("up")
  await user.click(within(top).getByRole("button", { name: "Close" }))

  await user.click(screen.getByRole("button", { name: "Left" }))
  const left = await screen.findByRole("dialog", { name: "Left drawer" })
  expect(left.getAttribute("data-swipe-direction")).toBe("left")
})

test("saving a nested drawer updates its parent and leaves it open", async () => {
  const user = userEvent.setup()
  render(<DrawerNested />)

  await user.click(screen.getByRole("button", { name: "Manage team member" }))
  const parent = await screen.findByRole("dialog", {
    name: "Manage team member",
  })
  await user.click(within(parent).getByRole("button", { name: "Edit details" }))
  const editor = await screen.findByRole("dialog", { name: "Edit details" })
  const name = within(editor).getByRole("textbox", { name: "Name" })
  await user.clear(name)
  await user.type(name, "Riley Patel")
  await user.click(within(editor).getByRole("button", { name: "Save changes" }))

  await waitFor(() =>
    expect(screen.queryByRole("dialog", { name: "Edit details" })).toBeNull()
  )
  expect(within(parent).getByText("Riley Patel")).toBeTruthy()
})

test("the profile example uses a bottom drawer at a narrow viewport", async () => {
  const user = userEvent.setup()
  useMobileViewport()
  try {
    render(<DrawerProfile />)
    await user.click(screen.getByRole("button", { name: "Edit profile" }))
    const panel = await screen.findByRole("dialog", { name: "Edit profile" })
    expect(panel.getAttribute("data-swipe-direction")).toBe("down")

    const email = within(panel).getByRole("textbox", { name: "Email" })
    await user.clear(email)
    await user.type(email, "maya@studio.example")
    await user.click(
      within(panel).getByRole("button", { name: "Save changes" })
    )
    expect(
      await screen.findByText("Maya Chen · maya@studio.example")
    ).toBeTruthy()
  } finally {
    vi.unstubAllGlobals()
  }
})

test("a narrow action menu uses the SDK sheet and preserves selection semantics", async () => {
  const user = userEvent.setup()
  useMobileViewport()
  try {
    render(<DrawerMenu />)
    await user.click(screen.getByRole("button", { name: "Actions" }))
    const menu = await screen.findByRole("menu")
    expect(menu.getAttribute("data-presentation")).toBe("sheet")
    const shuffle = within(menu).getByRole("menuitemcheckbox", {
      name: "Shuffle",
    })
    await user.click(shuffle)
    expect(shuffle.getAttribute("aria-checked")).toBe("true")

    await user.click(within(menu).getByRole("menuitem", { name: "Play" }))
    expect(await screen.findByText("Selected: Play")).toBeTruthy()
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull())
  } finally {
    vi.unstubAllGlobals()
  }
})

test("swiping inward on the edge opens the non-modal left drawer", async () => {
  render(<DrawerEdge />)
  const trigger = screen.getByRole("button", {
    name: "Open navigation from the left edge",
  })
  // The SDK measures the swipe row and its action rail before starting a drag.
  const row = screen.getByRole("listitem")
  const actions = row.querySelector<HTMLElement>('[data-side="start"]')!
  vi.spyOn(row, "getBoundingClientRect").mockReturnValue(
    new DOMRect(0, 0, 40, 224)
  )
  vi.spyOn(actions, "getBoundingClientRect").mockReturnValue(
    new DOMRect(0, 0, 40, 224)
  )
  // jsdom lacks the full PointerEvent implementation used by the drag behavior.
  class EdgePointerEvent extends MouseEvent {
    pointerId = 1
    pointerType = "touch"
    isPrimary = true
  }
  fireEvent(
    trigger,
    new EdgePointerEvent("pointerdown", {
      bubbles: true,
      button: 0,
      clientX: 4,
      clientY: 40,
    })
  )
  fireEvent(
    document,
    new EdgePointerEvent("pointermove", {
      bubbles: true,
      clientX: 80,
      clientY: 42,
    })
  )
  fireEvent(
    document,
    new EdgePointerEvent("pointerup", {
      bubbles: true,
      clientX: 84,
      clientY: 42,
    })
  )
  const drawer = await screen.findByRole("dialog", { name: "Navigation" })
  expect(drawer.getAttribute("data-swipe-direction")).toBe("left")
  expect(drawer.getAttribute("aria-modal")).not.toBe("true")
})

test("the pinned composer adds messages to the separately scrolling history", async () => {
  const user = userEvent.setup()
  render(<DrawerChat />)

  await user.click(screen.getByRole("button", { name: "Open chat drawer" }))
  const panel = await screen.findByRole("dialog", { name: "Project chat" })
  const log = within(panel).getByRole("log", { name: "Project chat history" })
  const field = within(panel).getByRole("textbox", { name: "Message" })
  expect(log.contains(field)).toBe(false)
  await user.type(field, "The review is ready")
  await user.click(within(panel).getByRole("button", { name: "Send message" }))
  expect(within(log).getByText("The review is ready")).toBeTruthy()
})

test("the context menu opens with the keyboard and runs an action", async () => {
  const user = userEvent.setup()
  render(<ContextMenu />)

  await user.tab()
  expect(document.activeElement).toBe(
    screen.getByLabelText("Open context actions")
  )
  // Browsers emit a contextmenu event with button 0 for the keyboard shortcut.
  fireEvent.contextMenu(document.activeElement!, { button: 0 })
  await user.click(await screen.findByRole("menuitem", { name: "Reload" }))
  expect(await screen.findByText("Selected: Reload")).toBeTruthy()
})

test("context-menu links retain their destinations and switch items update checked state", async () => {
  const user = userEvent.setup()
  const { unmount } = render(<ContextLinks />)
  fireEvent.contextMenu(screen.getByLabelText("Open context actions"), {
    button: 2,
  })
  expect(
    (await screen.findByRole("menuitem", { name: "Docs" })).getAttribute("href")
  ).toBe("/docs")
  unmount()

  render(<ContextSwitches />)
  fireEvent.contextMenu(screen.getByLabelText("Open context actions"), {
    button: 2,
  })
  const toggle = await screen.findByRole("menuitemcheckbox", {
    name: "Show preview",
  })
  expect(toggle.getAttribute("aria-checked")).toBe("false")
  await user.click(toggle)
  expect(toggle.getAttribute("aria-checked")).toBe("true")
})

test("the nested dropdown opens its submenu with arrow keys", async () => {
  const user = userEvent.setup()
  render(<NestedMenu />)

  await user.tab()
  await user.keyboard("{ArrowDown}{ArrowDown}{ArrowRight}")
  const choice = await screen.findByRole("menuitem", { name: "Sub item A" })
  expect(document.activeElement).toBe(choice)
  await user.keyboard("{Enter}")
  expect(await screen.findByText("Selected: Sub item A")).toBeTruthy()
})

test("hover opens the real action menu and choosing an item dismisses it", async () => {
  const user = userEvent.setup()
  render(<HoverMenu />)

  await user.hover(screen.getByRole("button", { name: "Hover or open menu" }))
  await user.click(await screen.findByRole("menuitem", { name: "Item one" }))
  expect(await screen.findByText("Selected: Item one")).toBeTruthy()
  await waitFor(() => expect(screen.queryByRole("menu")).toBeNull())
})
