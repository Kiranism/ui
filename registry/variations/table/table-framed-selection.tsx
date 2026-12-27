/**
 * @title Framed table with row selection
 * @description Select individual projects or the entire visible set with UI SDK.
 * @tags table, data
 */
import { ProjectBudgetTable } from "@/registry/components/project-budget-table"
import { Frame } from "@/registry/components/frame"

export default function Example() {
  return (
    <Frame className="w-full">
      <ProjectBudgetTable card selectable />
    </Frame>
  )
}
