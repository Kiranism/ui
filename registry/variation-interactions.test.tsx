import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test } from "vitest"

import PriceFilter from "./variations/slider/slider-price-histogram"
import Duration from "./variations/slider/slider-range-inputs"
import Password from "./variations/input-group/input-group-password-strength"
import Username from "./variations/input-group/input-group-character-counter"
import Lookup from "./variations/group/group-search"

test("both outer rates are included and a price change clears the applied count", async () => {
  const user = userEvent.setup()
  render(<PriceFilter />)
  await user.click(screen.getByRole("button", { name: "Show 124 rooms" }))
  expect(screen.getByText(/Showing 124 rooms/)).toBeTruthy()
  const low = screen.getByRole("slider", { name: "Minimum price" })
  low.focus()
  await user.keyboard("{End}")
  expect(screen.queryByText(/Showing 124 rooms/)).toBeNull()
  expect(screen.getByRole("button", { name: "Show 1 room" })).toBeTruthy()
  await user.keyboard("{Home}")
  expect(screen.getByRole("button", { name: "Show 124 rooms" })).toBeTruthy()
  screen.getByRole("slider", { name: "Maximum price" }).focus()
  await user.keyboard("{Home}")
  expect(screen.getByRole("button", { name: "Show 1 room" })).toBeTruthy()
})

test("editing a duration updates its thumb and a thumb updates its numeric field", async () => {
  const user = userEvent.setup()
  render(<Duration />)
  const start = screen.getByLabelText<HTMLInputElement>("Minimum minutes")
  await user.click(start)
  await user.keyboard("{ArrowUp}")
  const thumb = screen.getByRole<HTMLInputElement>("slider", {
    name: "Minimum duration",
  })
  expect(thumb.value).toBe("16")
  thumb.focus()
  await user.keyboard("{ArrowRight}")
  expect(start.value).toBe("17")
})

test("checking a password updates visible requirements without exposing it in the meter", async () => {
  const user = userEvent.setup()
  render(<Password />)
  const field = screen.getByLabelText<HTMLInputElement>("Password")
  expect(field.type).toBe("password")
  expect(field.hasAttribute("data-agent-secret")).toBe(true)
  await user.type(field, "PaperPlane42")
  expect(screen.getByText("4 of 4 met")).toBeTruthy()
  await user.click(screen.getByRole("button", { name: "Show password" }))
  expect(field.type).toBe("text")
  await user.click(screen.getByRole("button", { name: "Hide password" }))
  expect(field.type).toBe("password")
  await user.clear(field)
  expect(screen.getByText("0 of 4 met")).toBeTruthy()
})

test("username input enforces the limit displayed by the counter", async () => {
  const user = userEvent.setup()
  render(<Username />)
  const field = screen.getByRole<HTMLInputElement>("textbox", {
    name: "Username",
  })
  await user.type(field, "abcdefghijklmnopqrstuvwxyz")
  expect(field.value).toHaveLength(24)
  expect(screen.getByText("24 / 24")).toBeTruthy()
})

test("site lookup uses the chosen subdomain and protocol", async () => {
  const user = userEvent.setup()
  render(<Lookup />)
  await user.click(screen.getByRole("combobox", { name: "Subdomain" }))
  await user.click(await screen.findByRole("option", { name: "docs" }))
  await user.click(screen.getByRole("button", { name: "Search" }))
  expect(screen.getByText("https://docs.site.io")).toBeTruthy()
})
