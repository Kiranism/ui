/**
 * @title Card-frame table
 * @description Put a card-style table with a budget total in a bordered card frame.
 * @tags table, data
 */
import { ProjectBudgetTable } from "@/registry/components/project-budget-table"
import { CardFrame } from "@/registry/components/frame"

export default function Example() {
  return (
    <CardFrame className="w-full">
      <ProjectBudgetTable card />
    </CardFrame>
  )
}
