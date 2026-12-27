/**
 * @title Card-style table in a frame
 * @description Place a card-style project table in a padded frame.
 * @tags table, data
 */
import { ProjectBudgetTable } from "@/registry/components/project-budget-table"
import { Frame } from "@/registry/components/frame"

export default function Example() {
  return (
    <Frame className="w-full">
      <ProjectBudgetTable card />
    </Frame>
  )
}
