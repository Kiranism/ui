import { render, screen, waitFor, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test, vi } from "vitest"

import CompleteForm from "@/registry/variations/field/field-complete-form"
import MultipleCombobox from "@/registry/variations/field/field-multiple-combobox"
import RequiredField from "@/registry/variations/field/field-required"
import Validity from "@/registry/variations/field/field-validity"
import CurrencyGroup from "@/registry/variations/group/group-currency-select"
import NestedGroups from "@/registry/variations/group/group-nested"
import MemberFilter from "@/registry/variations/group/group-member-filter"
import CharacterCounter from "@/registry/variations/input-group/input-group-character-counter"
import ClearGroup from "@/registry/variations/input-group/input-group-clear"
import SearchWithVoice from "@/registry/variations/input-group/input-group-search-loader-and-voice"

test("required validation is connected to the password and clears after a correction", async () => {
  const user = userEvent.setup()
  render(<RequiredField />)

  const password = screen.getByLabelText(/^Password/)
  await user.click(screen.getByRole("button", { name: "Continue" }))
  const error = await screen.findByRole("alert")
  expect(error.textContent).toBe("Please fill out this field.")
  expect(password.getAttribute("aria-invalid")).toBe("true")
  expect(password.getAttribute("aria-describedby")).toBe(error.id)
  await user.type(password, "a corrected value")
  expect(screen.queryByRole("alert")).toBeNull()
})

test("entering a valid email updates the browser validity output", async () => {
  const user = userEvent.setup()
  render(<Validity />)

  const email = screen.getByRole("textbox", { name: "Email" })
  await user.type(email, "hello")
  expect(screen.getByRole("status").textContent).toContain(
    '"typeMismatch": true'
  )
  await user.type(email, "@example.com")
  expect(screen.getByRole("status").textContent).toContain('"valid": true')
})

test("the complete field form validates required controls and submits the chosen preferences", async () => {
  const user = userEvent.setup()
  render(<CompleteForm />)

  await user.click(screen.getByRole("button", { name: "Submit" }))
  expect(screen.getByText("Enter your full name.")).toBeTruthy()
  expect(screen.getByText("Enter a valid email address.")).toBeTruthy()

  await user.type(
    screen.getByRole("textbox", { name: "Full name" }),
    "Maya Chen"
  )
  await user.type(
    screen.getByRole("textbox", { name: "Email" }),
    "maya@example.com"
  )
  await user.click(screen.getByRole("combobox", { name: "Role" }))
  await user.click(await screen.findByRole("option", { name: "Designer" }))
  await user.click(
    screen.getByRole("checkbox", { name: "Subscribe to newsletter" })
  )
  await user.click(screen.getByRole("button", { name: "Submit" }))

  expect(
    screen.getByText("Maya Chen · maya@example.com · Designer · Newsletter on")
  ).toBeTruthy()
})

test("selecting another fruit adds a removable chip to the labeled field", async () => {
  const user = userEvent.setup()
  render(<MultipleCombobox />)

  await user.type(screen.getByRole("combobox", { name: "Fruits" }), "Pear")
  await user.click(await screen.findByRole("option", { name: "Pear" }))
  const remove = await screen.findByRole("button", { name: "Remove Pear" })
  expect(remove).toBeTruthy()
  await user.click(remove)
  expect(screen.queryByRole("button", { name: "Remove Pear" })).toBeNull()
})

test("joined currency and amount controls submit under their own form names", async () => {
  const user = userEvent.setup()
  render(<CurrencyGroup />)

  await user.click(screen.getByRole("combobox", { name: "Currency" }))
  await user.click(await screen.findByRole("option", { name: /EUR/ }))
  await user.click(screen.getByRole("button", { name: "Send amount" }))
  expect(screen.getByText("Amount: 10 EUR")).toBeTruthy()
})

test("nested pagination keeps the current page in sync across both groups", async () => {
  const user = userEvent.setup()
  render(<NestedGroups />)

  await user.click(screen.getByRole("button", { name: "Next page" }))
  const numbers = screen.getByRole("group", { name: "Page numbers" })
  expect(
    within(numbers)
      .getByRole("button", { name: "2" })
      .getAttribute("aria-current")
  ).toBe("page")
  await user.click(within(numbers).getByRole("button", { name: "5" }))
  const next = screen.getByRole("button", { name: "Next page" })
  expect(next.getAttribute("aria-disabled")).toBe("true")
  await user.click(next)
  expect(
    within(numbers)
      .getByRole("button", { name: "5" })
      .getAttribute("aria-current")
  ).toBe("page")
})

test("the joined member filter updates its selection and can be cleared", async () => {
  const user = userEvent.setup()
  render(<MemberFilter />)

  await user.click(screen.getByRole("button", { name: "Select members" }))
  await user.type(
    await screen.findByRole("combobox", { name: "Search members" }),
    "Jordan"
  )
  await user.click(await screen.findByRole("option", { name: "Jordan Lee" }))
  expect(screen.getByText("+2")).toBeTruthy()
  await user.keyboard("{Escape}")
  await user.click(screen.getByRole("button", { name: "Remove member filter" }))
  expect(screen.queryByText("+2")).toBeNull()
  expect(
    screen.getByRole("button", { name: "Select members" }).textContent
  ).toBe("Select members")
})

test("clearing the joined field empties it and returns focus to the input", async () => {
  const user = userEvent.setup()
  render(<ClearGroup />)

  const input = screen.getByRole<HTMLInputElement>("textbox", {
    name: "Text with clear button",
  })
  await user.click(screen.getByRole("button", { name: "Clear input" }))
  expect(input.value).toBe("")
  expect(document.activeElement).toBe(input)
  expect(screen.queryByRole("button", { name: "Clear input" })).toBeNull()
  await user.type(input, "New query")
  await user.keyboard("{Escape}")
  expect(input.value).toBe("")
  expect(document.activeElement).toBe(input)
})

test("the character counter updates as the decorated field changes", async () => {
  const user = userEvent.setup()
  const { container } = render(<CharacterCounter />)
  const input = screen.getByRole<HTMLInputElement>("textbox", {
    name: "Username",
  })

  await user.type(input, "maya")
  const counter = container.querySelector("[data-align=inline-end]")
  expect(counter?.textContent?.trim()).toMatch(/^4\s*\//)
})

test("a voice transcript flows through the search field and loading state", async () => {
  const user = userEvent.setup()
  class Recognition {
    onresult?: (event: { results: { transcript: string }[][] }) => void
    onend?: () => void
    start() {
      this.onresult?.({ results: [[{ transcript: "Apollo" }]] })
      queueMicrotask(() => this.onend?.())
    }
  }
  vi.stubGlobal("SpeechRecognition", Recognition)
  try {
    render(<SearchWithVoice />)
    await user.click(screen.getByRole("button", { name: "Voice search" }))
    expect(
      screen.getByRole<HTMLInputElement>("searchbox", { name: "Search" }).value
    ).toBe("Apollo")
    expect(await screen.findByText("Search: Apollo")).toBeTruthy()
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Voice search" })).toBeTruthy()
    )
  } finally {
    vi.unstubAllGlobals()
  }
})
