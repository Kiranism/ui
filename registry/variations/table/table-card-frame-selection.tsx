/**
 * @title Card-frame table with row selection
 * @description Select projects with checkboxes inside a bordered card frame.
 * @tags table, data
 */
import { ProjectBudgetTable } from "@/registry/components/project-budget-table"
import { CardFrame } from "@/registry/components/frame"

export default function Example() {
  return (
    <CardFrame className="w-full">
      <ProjectBudgetTable card selectable />
    </CardFrame>
  )
}
