import { createElement } from "react"
import { cleanup, render, screen } from "@testing-library/react"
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
  expect(await screen.findAllByRole("option")).toHaveLength(facets.tags.length)
  await user.type(input, last.label)
  await user.click(await screen.findByRole("option", { name: last.label }))
  expect(replace).toHaveBeenLastCalledWith(
    `/variations?component=input&tag=${last.value}`,
    { scroll: false }
  )
})
