import { act, render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { settle } from "@ui-sdk/core/testing"
import { createAgent } from "@ui-sdk/react/agent"
import { expect, test } from "vitest"

import { FlightTable } from "@/registry/components/flight-table"
import { ProjectBudgetTable } from "@/registry/components/project-budget-table"

const agent = createAgent()
const snapshot = () =>
  agent
    .snapshot()
    .find((item) => item.component === "data-table" && !item.offPage)!

async function run(action: string, ...args: unknown[]) {
  const result = await agent.act({
    steps: [{ ref: snapshot().ref, action, args }],
  })
  await act(settle)
  expect(result.ok, result.error?.message).toBe(true)
}

test("agent paging, selection, sorting and columns share the visible flight state", async () => {
  render(<FlightTable />)
  await act(settle)
  expect(snapshot()).toMatchObject({
    label: "Flight departures",
    page: 1,
    pageCount: 3,
    items: expect.arrayContaining([
      expect.objectContaining({ value: "1", label: "flight AA1234" }),
    ]),
  })
  expect(snapshot().actions).toEqual(
    expect.arrayContaining([
      "sortBy",
      "selectRow",
      "selectAll",
      "goToPage",
      "toggleColumn",
    ])
  )
  await run("sortBy", "flightCode", "asc")
  expect(
    screen
      .getByRole("button", { name: "Flight" })
      .closest("th")
      ?.getAttribute("aria-sort")
  ).toBe("ascending")
  await run("selectAll", true)
  const all = screen.getByRole("checkbox", {
    name: "Select all flights on this page",
  })
  expect(all.getAttribute("aria-checked")).toBe("true")
  await run("goToPage", 2)
  expect(all.getAttribute("aria-checked")).toBe("false")
  await run("selectAll", true)
  await run("selectAll", false)
  await run("goToPage", 1)
  expect(all.getAttribute("aria-checked")).toBe("true")
  await run("toggleColumn", "gate")
  expect(screen.queryByRole("button", { name: "Gate" })).toBeNull()
  const user = userEvent.setup()
  await user.click(screen.getByRole("button", { name: "Columns" }))
  await user.click(
    await screen.findByRole("menuitemcheckbox", { name: "Gate" })
  )
  expect(screen.getByRole("button", { name: "Gate" })).toBeTruthy()
})

test("stable project IDs survive numeric sorting and a partial page clear", async () => {
  render(<ProjectBudgetTable selectable />)
  await act(settle)
  expect(snapshot().actions).not.toContain("goToPage")
  await run("selectRow", "website", true)
  await run("sortBy", "budget", "desc")
  const table = screen.getByRole("table", { name: "Project budgets" })
  expect(within(table).getAllByRole("row")[1].textContent).toContain(
    "Website redesign"
  )
  const first = within(table).getByRole("checkbox", {
    name: "Select Website redesign",
  })
  expect(first.getAttribute("aria-checked")).toBe("true")
  await run("selectAll", false)
  expect(first.getAttribute("aria-checked")).toBe("false")
  const invalid = await agent.act({
    steps: [{ ref: snapshot().ref, action: "selectRow", args: ["missing"] }],
  })
  expect(invalid.ok).toBe(false)
})

test("arrow keys move the active cell and Shift extends the range", async () => {
  const user = userEvent.setup()
  render(<ProjectBudgetTable />)
  await act(settle)
  expect(snapshot().actions).not.toContain("selectAll")
  const cells = screen.getAllByRole("cell")
  cells[0].focus()
  await user.keyboard("{ArrowRight}")
  expect(document.activeElement).toBe(cells[1])
  await user.keyboard("{Shift>}{ArrowDown}{/Shift}")
  expect(cells[1].getAttribute("data-selected")).not.toBeNull()
  expect(cells[5].getAttribute("data-selected")).not.toBeNull()
})
