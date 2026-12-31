import { createElement } from "react"
import { cleanup, render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, expect, test, vi } from "vitest"

import { variationFacets, variations } from "@/lib/variations"

import { VariationFilterInput } from "./variation-filter-input"

const replace = vi.hoisted(() => vi.fn())
vi.mock("next/navigation", () => ({ useRouter: () => ({ replace }) }))

afterEach(cleanup)

test("the tag picker includes the last tag and preserves a linked component", async () => {
  const user = userEvent.setup()
  const facets = variationFacets(variations, {})
  const last = facets.tags.at(-1)!
  render(
    createElement(VariationFilterInput, {
      ...facets,
      hasResults: true,
      filters: { component: "input" },
    })
  )
  const input = screen.getByRole("combobox", { name: "Search variations" })
  await user.click(input)
  const tags = await screen.findByRole("group", { name: "Tags" })
  expect(within(tags).getAllByRole("option")).toHaveLength(facets.tags.length)
  await user.type(input, last.label)
  await user.click(await screen.findByRole("option", { name: last.label }))
  expect(replace).toHaveBeenLastCalledWith(
    `/variations?component=input&tag=${last.value}`,
    { scroll: false }
  )
})

test("every component is offered with its count and Tabs is selectable by name", async () => {
  const user = userEvent.setup()
  const facets = variationFacets(variations, {})
  render(
    createElement(VariationFilterInput, {
      ...facets,
      hasResults: true,
      filters: {},
    })
  )
  const input = screen.getByRole("combobox", { name: "Search variations" })
  await user.click(input)
  const group = await screen.findByRole("group", { name: "Components" })
  expect(
    within(group)
      .getAllByRole("option")
      .map((option) => option.textContent)
  ).toEqual(facets.components.map(({ label, count }) => label + count))
  await user.type(input, "tabs")
  await user.click(await screen.findByRole("option", { name: "Tabs" }))
  expect(replace).toHaveBeenLastCalledWith("/variations?component=tabs", {
    scroll: false,
  })
  expect(screen.queryByRole("listbox")).toBeNull()
})

test("Enter chooses an exact component before partial matches and same-name tags", async () => {
  const user = userEvent.setup()
  render(
    createElement(VariationFilterInput, {
      ...variationFacets(variations, {}),
      hasResults: true,
      filters: { tag: "form", view: "list" },
    })
  )
  const input = screen.getByRole("combobox", { name: "Search variations" })
  await user.type(input, "input{Enter}")
  expect(replace).toHaveBeenLastCalledWith(
    "/variations?component=input&tag=form&view=list",
    { scroll: false }
  )
})
