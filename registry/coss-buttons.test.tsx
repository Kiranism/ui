import { render, screen, waitFor, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test, vi } from "vitest"

import CancelableDownload from "@/registry/variations/button/button-cancelable-download"
import CopyButton from "@/registry/variations/button/button-copy-feedback"
import DirectionPad from "@/registry/variations/button/button-direction-pad"
import LikeButton from "@/registry/variations/button/button-like-count"
import PendingAction from "@/registry/variations/button/button-pending-action"

test("the copy action writes the visible workspace ID and announces success", async () => {
  const user = userEvent.setup()
  const write = vi
    .spyOn(navigator.clipboard, "writeText")
    .mockResolvedValue(undefined)

  try {
    render(<CopyButton />)
    expect(screen.getByText("atlas-studio")).toBeTruthy()
    await user.click(screen.getByRole("button", { name: "Copy workspace ID" }))
    expect(write).toHaveBeenCalledWith("atlas-studio")
    expect(await screen.findByText("Workspace ID copied.")).toBeTruthy()
  } finally {
    write.mockRestore()
  }
})

test("the directional pad adjusts each coordinate independently", async () => {
  const user = userEvent.setup()
  render(<DirectionPad />)

  await user.click(screen.getByRole("button", { name: "Move right" }))
  await user.click(screen.getByRole("button", { name: "Move down" }))
  expect(screen.getByRole("status").textContent).toBe("Position: 1, 1")
  await user.click(screen.getByRole("button", { name: "Move up" }))
  expect(screen.getByRole("status").textContent).toBe("Position: 1, 0")
})

test("a reaction toggles its pressed state and count together", async () => {
  const user = userEvent.setup()
  render(<LikeButton />)

  const button = screen.getByRole("button", { name: "Like" })
  expect(within(button).getByText("18")).toBeTruthy()
  await user.click(button)
  expect(within(button).getByText("19")).toBeTruthy()
  expect(button.getAttribute("aria-pressed")).toBe("true")
  await user.click(button)
  expect(within(button).getByText("18")).toBeTruthy()
  expect(button.getAttribute("aria-pressed")).toBe("false")
})

test("the pending action marks the button busy until its promise settles", async () => {
  const user = userEvent.setup()
  render(<PendingAction />)

  const button = screen.getByRole("button", { name: "Save changes" })
  await user.click(button)
  expect(button.getAttribute("data-pending")).not.toBeNull()
  await waitFor(() => expect(button.getAttribute("data-pending")).toBeNull(), {
    timeout: 3000,
  })
})

test("cancelling report preparation clears progress and allows a fresh attempt", async () => {
  const user = userEvent.setup()
  render(<CancelableDownload />)

  await user.click(screen.getByRole("button", { name: "Prepare report" }))
  expect(
    screen.getByRole("progressbar", { name: "Report preparation progress" })
  ).toBeTruthy()
  await user.click(
    screen.getByRole("button", { name: "Cancel report preparation" })
  )
  expect(screen.getByRole("status").textContent).toBe(
    "Report preparation cancelled."
  )
  expect(screen.queryByRole("progressbar")).toBeNull()
  await user.click(screen.getByRole("button", { name: "Prepare report" }))
  expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe(
    "0"
  )
})
