import { VariationBoard } from "@/components/docs/variation-board"
import { filterVariations, variations } from "@/lib/variations"

/** Every variant is shown with its original fragment identifier. */
export function Variations({
  component,
  tag,
}: {
  component: string
  tag?: string
}) {
  const list = filterVariations(variations, { component, tag })
  if (list.length === 0) {
    throw new Error(`[variations] none for "${component}"`)
  }

  return <VariationBoard items={list} />
}
