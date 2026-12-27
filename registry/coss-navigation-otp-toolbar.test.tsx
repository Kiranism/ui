import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test, vi } from "vitest"

import Navigation from "@/registry/variations/navigation/navigation-segmented"
import MaskedCode from "@/registry/variations/otp-field/otp-field-masked"
import TierCode from "@/registry/variations/otp-field/otp-field-tier-code"
import VerificationCode from "@/registry/variations/otp-field/otp-field-validated"
import GroupedCode from "@/registry/variations/otp-field/otp-field-with-separator"
import SwappingSlider from "@/registry/variations/slider/slider-swapping-thumbs"
import FormatToolbar from "@/registry/variations/toolbar/toolbar-formatting"

test("segmented links update the current section and have real fragment destinations", async () => {
  const user = userEvent.setup()
  const before = window.location.href
  render(<Navigation />)

  try {
    const overview = screen.getByRole("link", { name: "Overview" })
    const activity = screen.getByRole("link", { name: "Activity" })
    expect(overview.getAttribute("aria-current")).toBe("page")
    const href = activity.getAttribute("href")!
    expect(document.getElementById(href.slice(1))).toBeTruthy()

    await user.click(activity)
    await waitFor(() => expect(window.location.hash).toBe(href))
    expect(activity.getAttribute("aria-current")).toBe("page")
    expect(overview.hasAttribute("aria-current")).toBe(false)
  } finally {
    window.history.replaceState(null, "", before)
  }
})

test("the grouped OTP field accepts a formatted code in its single input", async () => {
  const user = userEvent.setup()
  const { container } = render(<GroupedCode />)
  const input = screen.getByRole<HTMLInputElement>("textbox", {
    name: "Verification code",
  })

  await user.click(input)
  // The pinned SDK reports "paste" through its dev hook as a vocabulary warning.
  vi.stubGlobal("__UI_SDK_STRICT__", false)
  const warning = vi.spyOn(console, "warn").mockImplementation(() => {})
  try {
    await user.paste("123-456")
    expect(
      warning.mock.calls.every(
        ([message]) =>
          typeof message === "string" && message.includes("reported `paste`")
      )
    ).toBe(true)
  } finally {
    warning.mockRestore()
    vi.unstubAllGlobals()
  }

  expect(input.value).toBe("123456")
  expect(container.querySelectorAll("input")).toHaveLength(1)
  expect(
    container.querySelectorAll('[data-slot="otp-input-slot"]')
  ).toHaveLength(6)
})

test("the SDK pattern rejects unsupported characters in the tier code", async () => {
  const user = userEvent.setup()
  render(<TierCode />)
  const input = screen.getByRole<HTMLInputElement>("textbox", {
    name: "Tier code",
  })

  await user.click(input)
  await user.paste("0a37")
  expect(input.value).toBe("")

  await user.type(input, "0a37")
  expect(input.value).toBe("03")
  expect(input.getAttribute("aria-describedby")).toBeTruthy()
  expect(screen.getByText("Digits 0–3 only.")).toBeTruthy()
})

test("a completed verification code reports errors and accepts a corrected code", async () => {
  const user = userEvent.setup()
  render(<VerificationCode />)
  const input = screen.getByRole<HTMLInputElement>("textbox", {
    name: "Verification code",
  })

  await user.click(input)
  await user.paste("654321")
  expect(input.getAttribute("aria-invalid")).toBe("true")
  expect(screen.getByText("Code must be 123456.")).toBeTruthy()

  await user.clear(input)
  await user.paste("123456")
  expect(input.hasAttribute("aria-invalid")).toBe(false)
  expect(screen.getByText("Code verified.")).toBeTruthy()
})

test("masked code keeps its input value and renders only mask characters in the slots", async () => {
  const user = userEvent.setup()
  const { container } = render(<MaskedCode />)
  const input = screen.getByRole<HTMLInputElement>("textbox", {
    name: "Access code",
  })

  await user.click(input)
  await user.paste("123456")

  const slots = container.querySelectorAll('[data-slot="otp-input-slot"]')
  expect(input.value).toBe("123456")
  expect(Array.from(slots, (slot) => slot.textContent)).toEqual(
    Array(6).fill("•")
  )
})

test("the toolbar combines roving focus, format actions, and the font select", async () => {
  const user = userEvent.setup()
  render(<FormatToolbar />)
  const center = screen.getByRole("button", { name: "Align center" })
  const amount = screen.getByLabelText("Formatted cell")

  await user.tab()
  expect(document.activeElement).toBe(
    screen.getByRole("button", { name: "Align left" })
  )
  await user.keyboard("{ArrowRight}")
  expect(document.activeElement).toBe(center)
  await user.keyboard(" ")
  expect(amount.style.textAlign).toBe("center")

  await user.click(screen.getByRole("button", { name: "Format as currency" }))
  expect(amount.textContent).toBe("$42.00")
  await user.click(screen.getByRole("combobox", { name: "Font" }))
  await user.click(await screen.findByRole("option", { name: "Arial" }))
  expect(amount.style.fontFamily).toBe("Arial")
  await user.click(screen.getByRole("button", { name: "Save" }))
  expect(screen.getByText("Formatting saved.")).toBeTruthy()
})

test("the range slider swaps its bounds while keeping keyboard focus on the same thumb", async () => {
  const user = userEvent.setup()
  render(<SwappingSlider />)
  const minimum = screen.getByRole<HTMLInputElement>("slider", {
    name: "Minimum value",
  })
  const maximum = screen.getByRole<HTMLInputElement>("slider", {
    name: "Maximum value",
  })

  await user.tab()
  await user.keyboard("{End}")

  expect(document.activeElement).toBe(minimum)
  expect(screen.getByRole("slider", { name: "Maximum value" })).toBe(minimum)
  expect(screen.getByRole("slider", { name: "Minimum value" })).toBe(maximum)
  expect(minimum.value).toBe("100")
  expect(maximum.value).toBe("75")
})

test("a dragged range thumb crosses its neighbor on the shared track", async () => {
  render(<SwappingSlider />)
  const minimum = screen.getByRole<HTMLInputElement>("slider", {
    name: "Minimum value",
  })
  const thumb = minimum.closest<HTMLElement>('[data-slot="slider-thumb"]')!
  const track = thumb.closest<HTMLElement>('[data-slot="slider-track"]')!
  vi.spyOn(track, "getBoundingClientRect").mockReturnValue(
    new DOMRect(0, 0, 100, 28)
  )
  const pointer = { pointerId: 1, pointerType: "mouse", isPrimary: true }

  fireEvent.pointerDown(thumb, {
    ...pointer,
    clientX: 25,
    button: 0,
    buttons: 1,
  })
  fireEvent.pointerMove(document, { ...pointer, clientX: 90, buttons: 1 })
  fireEvent.pointerUp(document, { ...pointer, clientX: 90, button: 0 })

  await waitFor(() => expect(minimum.value).toBe("90"))
  expect(screen.getByRole("slider", { name: "Maximum value" })).toBe(minimum)
  expect(document.activeElement).toBe(minimum)
})
