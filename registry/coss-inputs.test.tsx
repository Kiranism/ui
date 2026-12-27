import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test } from "vitest"

import HighlightFirst from "@/registry/variations/autocomplete/autocomplete-highlight-first"
import TeamForm from "@/registry/variations/autocomplete/autocomplete-required-form"
import TriggerAndClear from "@/registry/variations/autocomplete/autocomplete-with-trigger-and-clear"
import ResponseErrors from "@/registry/variations/form/form-response-errors"
import FileInput from "@/registry/variations/input/input-file"
import Visibility from "@/registry/variations/input/input-password-visibility"
import NumberSteps from "@/registry/variations/number-input/number-input-custom-steps"
import QuantityForm from "@/registry/variations/number-input/number-input-quantity-form"
import RequiredDetails from "@/registry/variations/textarea/textarea-required-field"

test("the highlighted autocomplete suggestion can be picked with Enter", async () => {
  const user = userEvent.setup()
  render(<HighlightFirst />)

  const field = screen.getByRole<HTMLInputElement>("combobox", {
    name: "Search teams",
  })
  await user.type(field, "Eng")
  await screen.findByRole("option", { name: "Engineering" })
  await user.keyboard("{Enter}")
  expect(field.value).toBe("Engineering")
})

test("the autocomplete trigger opens all teams and the clear action clears and refocuses the field", async () => {
  const user = userEvent.setup()
  render(<TriggerAndClear />)

  const field = screen.getByRole<HTMLInputElement>("combobox", {
    name: "Search teams",
  })
  await user.click(
    screen.getByRole("button", { name: "Show team suggestions" })
  )
  await user.click(await screen.findByRole("option", { name: "Finance" }))
  expect(field.value).toBe("Finance")
  await user.click(screen.getByRole("button", { name: "Clear team" }))
  expect(field.value).toBe("")
  expect(document.activeElement).toBe(field)
})

test("the autocomplete form rejects empty text and accepts a team outside the suggestions", async () => {
  const user = userEvent.setup()
  render(<TeamForm />)

  const save = screen.getByRole("button", { name: "Save team" })
  await user.click(save)
  expect(await screen.findByText("Enter a team name.")).toBeTruthy()
  await user.type(
    screen.getByRole("combobox", { name: "Team name" }),
    "Operations"
  )
  await user.click(save)
  expect(await screen.findByText("Saved team: Operations")).toBeTruthy()
})

test("a file selected through the native picker stays on the input", async () => {
  const user = userEvent.setup()
  render(<FileInput />)

  const input = screen.getByLabelText<HTMLInputElement>("Choose a document")
  const file = new File(["example"], "report.txt", { type: "text/plain" })
  await user.upload(input, file)
  expect(input.files?.item(0)).toBe(file)
})

test("the visibility toggle updates the password input type and keeps its value", async () => {
  const user = userEvent.setup()
  render(<Visibility />)

  const field = screen.getByLabelText<HTMLInputElement>("Password")
  await user.type(field, "Example only")
  await user.click(screen.getByRole("button", { name: "Show password" }))
  expect(field.type).toBe("text")
  expect(field.value).toBe("Example only")
  await user.click(screen.getByRole("button", { name: "Hide password" }))
  expect(field.type).toBe("password")
  expect(field.value).toBe("Example only")
})

test("the custom steppers update two independent values with their own increments", async () => {
  const user = userEvent.setup()
  render(<NumberSteps />)

  await user.click(screen.getByRole("button", { name: "Increase batch size" }))
  await user.click(screen.getByRole("button", { name: "Increase measurement" }))
  expect(
    screen.getByRole<HTMLInputElement>("textbox", { name: "Batch size" }).value
  ).toBe("10")
  expect(
    screen.getByRole<HTMLInputElement>("textbox", { name: "Measurement" }).value
  ).toBe("0.1")
})

test("the booking form submits the numeric value set by the stepper", async () => {
  const user = userEvent.setup()
  render(<QuantityForm />)

  await user.click(screen.getByRole("button", { name: "Add one person" }))
  await user.click(
    screen.getByRole("button", { name: "Save booking quantity" })
  )
  expect(screen.getByRole("status").textContent).toBe("Saved quantity: 2")
})

test("a required textarea reports an inline error and saves valid text", async () => {
  const user = userEvent.setup()
  render(<RequiredDetails />)

  const save = screen.getByRole("button", { name: "Save report details" })
  const field = screen.getByRole("textbox", { name: "Report details" })
  await user.click(save)
  expect(field.getAttribute("aria-invalid")).toBe("true")
  expect(screen.getByText("Enter details about the report.")).toBeTruthy()
  await user.type(field, "Include the last three reporting periods.")
  expect(field.getAttribute("aria-invalid")).toBeNull()
  await user.click(save)
  expect(await screen.findByText("Report details saved.")).toBeTruthy()
})

test("response validation associates errors with each field and permits a corrected submission", async () => {
  const user = userEvent.setup()
  render(<ResponseErrors />)

  const save = screen.getByRole("button", { name: "Save profile" })
  await user.click(save)
  expect(await screen.findByText("Enter a name.")).toBeTruthy()
  expect(screen.getByText("Enter a positive whole number.")).toBeTruthy()
  const name = screen.getByRole("textbox", { name: "Name" })
  const age = screen.getByRole("textbox", { name: "Age" })
  expect(name.getAttribute("aria-describedby")).toBeTruthy()
  expect(age.getAttribute("aria-describedby")).toBeTruthy()
  await user.type(name, "Alex")
  await user.type(age, "29")
  await user.click(save)
  expect(await screen.findByText("Profile saved.")).toBeTruthy()
})
