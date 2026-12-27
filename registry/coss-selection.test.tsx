import { render, screen, waitFor, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test } from "vitest"

import { getTimeZoneOptions } from "@/registry/lib/time-zone-options"
import MultipleFruitForm from "@/registry/variations/combobox/combobox-multiple-form"
import CountryCombobox from "@/registry/variations/combobox/combobox-search-in-popup"
import MemberRows from "@/registry/variations/combobox/combobox-stacked-members"
import PaletteRadioCards from "@/registry/variations/radio-group/radio-group-palette-grid"
import FrequencyForm from "@/registry/variations/radio-group/radio-group-form"
import DisabledOptionSelect from "@/registry/variations/select/select-disabled-option"
import MultipleSelect from "@/registry/variations/select/select-multiple"
import FrameworkSelect from "@/registry/variations/select/select-required-form"

test("multiple select keeps its list open and updates the selection summary", async () => {
  const user = userEvent.setup()
  render(<MultipleSelect />)

  const trigger = screen.getByRole("combobox", {
    name: "Programming languages",
  })
  expect(trigger.textContent).toContain("JavaScript (+1 more)")
  await user.click(trigger)
  const rust = await screen.findByRole("option", { name: "Rust" })
  await user.click(rust)
  expect(rust.getAttribute("aria-selected")).toBe("true")
  expect(trigger.getAttribute("aria-expanded")).toBe("true")
  expect(trigger.textContent).toContain("JavaScript (+2 more)")
})

test("disabled select options remain visible but cannot be chosen", async () => {
  const user = userEvent.setup()
  render(<DisabledOptionSelect />)

  await user.click(screen.getByRole("combobox", { name: "Framework" }))
  const unavailable = await screen.findByRole("option", { name: "Astro" })
  expect(unavailable.getAttribute("aria-disabled")).toBe("true")
  await user.click(screen.getByRole("option", { name: "Vite" }))
  expect(screen.getByRole("combobox", { name: "Framework" }).textContent).toBe(
    "Vite"
  )
})

test("a required select submits the option ID and rejects an empty choice", async () => {
  const user = userEvent.setup()
  render(<FrameworkSelect />)

  const save = screen.getByRole("button", { name: "Save framework" })
  await user.click(save)
  expect(await screen.findByText("Choose a framework.")).toBeTruthy()
  await user.click(screen.getByRole("combobox", { name: "Framework" }))
  await user.click(await screen.findByRole("option", { name: "SvelteKit" }))
  await user.click(save)
  expect(screen.getByText("Saved framework: svelte")).toBeTruthy()
})

test("a popup combobox searches within the popup and returns focus after selection", async () => {
  const user = userEvent.setup()
  render(<CountryCombobox />)

  const trigger = screen.getByRole("button", { name: "Country" })
  expect(trigger.textContent).toContain("Canada")
  await user.click(trigger)
  const input = await screen.findByRole("combobox", {
    name: "Search countries",
  })
  await user.type(input, "Jap")
  await user.click(await screen.findByRole("option", { name: "Japan" }))
  expect(trigger.textContent).toContain("Japan")
  await waitFor(() => expect(document.activeElement).toBe(trigger))
})

test("multiple combobox submits each chip separately and supports removal", async () => {
  const user = userEvent.setup()
  render(<MultipleFruitForm />)

  const save = screen.getByRole("button", { name: "Save fruits" })
  await user.click(save)
  expect(await screen.findByText("Choose at least one fruit.")).toBeTruthy()
  const input = screen.getByRole("combobox", { name: "Favorite fruits" })
  await user.type(input, "Apple")
  await user.click(await screen.findByRole("option", { name: "Apple" }))
  await user.type(input, "Pear")
  await user.click(await screen.findByRole("option", { name: "Pear" }))
  await user.click(save)
  expect(screen.getByText(/^Saved: (Apple, Pear|Pear, Apple)$/)).toBeTruthy()
  await user.click(screen.getByRole("button", { name: "Remove Apple" }))
  await user.click(save)
  expect(screen.getByText("Saved: Pear")).toBeTruthy()
})

test("the stacked picker adds a matching member and returns focus when removed", async () => {
  const user = userEvent.setup()
  render(<MemberRows />)

  const input = screen.getByRole("combobox", { name: "Add team members" })
  await user.type(input, "Avery")
  await user.click(await screen.findByRole("option", { name: "Avery Shah" }))
  const list = screen.getByRole("list", { name: "Selected members" })
  expect(within(list).getAllByRole("listitem")).toHaveLength(3)
  await user.click(
    within(list).getByRole("button", { name: "Remove Avery Shah" })
  )
  expect(within(list).getAllByRole("listitem")).toHaveLength(2)
  await waitFor(() => expect(document.activeElement).toBe(input))
})

test("radio groups support arrow navigation and submit the checked value", async () => {
  const user = userEvent.setup()
  render(<FrequencyForm />)

  await user.tab()
  expect(document.activeElement).toBe(
    screen.getByRole("radio", { name: "Weekly" })
  )
  await user.keyboard("{ArrowDown}")
  expect(
    screen.getByRole("radio", { name: "Monthly" }).getAttribute("aria-checked")
  ).toBe("true")
  await user.click(screen.getByRole("button", { name: "Save frequency" }))
  expect(screen.getByText("Saved: Monthly")).toBeTruthy()
})

test("palette cards remain selectable radios through their tooltip wrappers", async () => {
  const user = userEvent.setup()
  render(<PaletteRadioCards />)

  const dusk = screen.getByRole("radio", { name: "Dusk" })
  expect(dusk.getAttribute("aria-checked")).toBe("true")
  await user.click(screen.getByRole("radio", { name: "Orchard" }))
  expect(
    screen.getByRole("radio", { name: "Orchard" }).getAttribute("aria-checked")
  ).toBe("true")
  expect(dusk.getAttribute("aria-checked")).toBe("false")
})

test("time zone option offsets follow the reference date and include fractional offsets", () => {
  const winter = getTimeZoneOptions(new Date("2026-01-15T12:00:00Z"))
  const summer = getTimeZoneOptions(new Date("2026-07-15T12:00:00Z"))
  const find = (items: typeof winter, zone: string) =>
    items.find((item) => item.value === zone)?.offset

  expect(find(winter, "America/New_York")).toBe(-300)
  expect(find(summer, "America/New_York")).toBe(-240)
  expect(winter.some((zone) => zone.offset === 330)).toBe(true)
  expect(
    winter.every(
      (zone, index) => index === 0 || winter[index - 1]!.offset <= zone.offset
    )
  ).toBe(true)
})
