/**
 * @title Review queue with a work limit
 * @description Keep a compact board within its review capacity and explain rejected moves.
 * @tags dashboard, capacity, workflow
 */
"use client"
import * as React from "react"
import {
  Kanban,
  KanbanBoard,
  KanbanColumn,
  KanbanItem,
} from "@/registry/components/kanban"

type Task = { id: string; title: string }
const limit = 2
const getId = (task: Task) => task.id
export default function KanbanReviewLimit() {
  const [columns, setColumns] = React.useState<Record<string, Task[]>>({
    Backlog: [
      { id: "UI-17", title: "Polish search" },
      { id: "UI-21", title: "Update filters" },
    ],
    Review: [{ id: "UI-12", title: "Add CSV export" }],
  })
  const full = columns.Review.length >= limit
  return (
    <div className="grid w-full max-w-lg gap-3">
      <Kanban
        value={columns}
        getItemValue={getId}
        getItemLabel={(task) => task.title}
        accepts={(_, column) => column !== "Review" || !full}
        onValueChange={setColumns}
      >
        <KanbanBoard<Task> className="grid h-auto grid-cols-1 gap-3 sm:grid-cols-2">
          {(board) =>
            Object.entries(board).map(([name, tasks]) => (
              <KanbanColumn
                key={name}
                value={name}
                className="min-h-28 bg-muted dark:bg-muted"
              >
                <div className="flex justify-between gap-2 text-sm font-medium">
                  {name}
                  <span className="text-xs text-muted-foreground tabular-nums">
                    {tasks.length}
                    {name === "Review" ? " / " + limit : null}
                  </span>
                </div>
                {tasks.map((task) => (
                  <KanbanItem
                    key={task.id}
                    value={task.id}
                    className="grid gap-1 rounded-md border bg-card p-2 text-sm"
                  >
                    <span className="font-mono text-xs text-muted-foreground">
                      {task.id}
                    </span>
                    {task.title}
                  </KanbanItem>
                ))}
              </KanbanColumn>
            ))
          }
        </KanbanBoard>
      </Kanban>
      <p role="status" className="text-xs text-muted-foreground">
        {full
          ? "Review is full. Move a task back before adding another."
          : "Review holds up to two tasks."}
      </p>
    </div>
  )
}
