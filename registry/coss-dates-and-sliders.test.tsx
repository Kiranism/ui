import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test } from "vitest"

import AppointmentCalendar from "@/registry/variations/calendar/calendar-appointment-slots"
import DateInputCalendar from "@/registry/variations/calendar/calendar-date-input"
import TimeAutocomplete from "@/registry/variations/calendar/calendar-time-autocomplete"
import WeekNumbers from "@/registry/variations/calendar/calendar-week-numbers"
import SelectNavigation from "@/registry/variations/calendar/calendar-custom-select-navigation"
import CloseOnSelect from "@/registry/variations/date-picker/date-picker-close-on-select"
import SliderForm from "@/registry/variations/slider/slider-form"
import SliderButtons from "@/registry/variations/slider/slider-step-buttons"

test("a labeled range thumb steps with the keyboard and submits both values", async () => {
  const user = userEvent.setup()
  render(<SliderForm />)

  await user.tab()
  expect(document.activeElement).toBe(
    screen.getByRole("slider", { name: "Minimum volume" })
  )
  await user.keyboard("{ArrowRight}")
  await user.click(screen.getByRole("button", { name: "Submit" }))
  expect(screen.getByText("Submitted volume: 26–75")).toBeTruthy()
})

test("step buttons update the slider's interactive value", async () => {
  const user = userEvent.setup()
  render(<SliderButtons />)

  await user.click(screen.getByRole("button", { name: "Increase value" }))
  expect(screen.getByText("105 credits/mo")).toBeTruthy()
  expect(
    screen.getByRole<HTMLInputElement>("slider", { name: "Credits" }).value
  ).toBe("105")
})

test("a date entered in the field selects the corresponding date and month", () => {
  const { container } = render(<DateInputCalendar />)

  fireEvent.change(screen.getByLabelText("Enter date"), {
    target: { value: "2026-11-21" },
  })

  expect(screen.getByRole("heading", { name: "November 2026" })).toBeTruthy()
  expect(
    container.querySelector('[data-value="2026-11-21"][data-selected]')
  ).toBeTruthy()
})

test("calendar month navigation selects a different month from the menu", async () => {
  const user = userEvent.setup()
  render(<SelectNavigation />)

  await user.click(screen.getByRole("combobox", { name: "Month" }))
  await user.click(await screen.findByRole("option", { name: "February" }))
  expect(screen.getByRole("heading", { name: "February 2026" })).toBeTruthy()
})

test("ISO week numbers follow the calendar navigation", async () => {
  const user = userEvent.setup()
  render(<WeekNumbers />)

  expect(screen.getAllByRole("rowheader")).toHaveLength(6)
  const firstWeek = screen.getAllByRole("rowheader")[0].textContent
  await user.click(screen.getByRole("button", { name: "Next month" }))
  expect(screen.getAllByRole("rowheader")[0].textContent).not.toBe(firstWeek)
})

test("changing the appointment date clears the current time slot", async () => {
  const user = userEvent.setup()
  const { container } = render(<AppointmentCalendar />)

  expect(
    screen.getByRole("button", { name: "09:00" }).getAttribute("aria-disabled")
  ).toBe("true")
  const time = screen.getByRole("button", { name: "10:00" })
  await user.click(time)
  expect(time.getAttribute("aria-pressed")).toBe("true")
  const dates = container.querySelectorAll<HTMLElement>(
    "[data-slot=calendar-day]:not([data-disabled]):not([data-selected])"
  )
  expect(dates.length).toBeGreaterThan(0)
  await user.click(dates[0])
  expect(time.getAttribute("aria-pressed")).toBe("false")
})

test("selecting a date closes its popup and returns focus to the updated trigger", async () => {
  const user = userEvent.setup()
  render(<CloseOnSelect />)

  const trigger = screen.getByRole("button", { name: "Pick a date" })
  await user.click(trigger)
  const grid = await screen.findByRole("grid")
  const day = grid.querySelector<HTMLElement>(
    "[data-slot=calendar-day]:not([data-disabled]):not([data-outside])"
  )
  expect(day).toBeTruthy()
  await user.click(day!)
  await waitFor(() =>
    expect(trigger.getAttribute("aria-expanded")).toBe("false")
  )
  expect(trigger.textContent).not.toContain("Pick a date")
  await waitFor(() => expect(document.activeElement).toBe(trigger))
})

test("24-hour suggestions match typed digits and retain the selected date", async () => {
  const user = userEvent.setup()
  render(<TimeAutocomplete />)

  const input = screen.getByRole("combobox", { name: "Enter time" })
  await user.clear(input)
  await user.type(input, "15")
  await user.click(await screen.findByRole("option", { name: "15:30" }))
  expect(screen.getByText("2026-10-16 at 15:30")).toBeTruthy()
})
