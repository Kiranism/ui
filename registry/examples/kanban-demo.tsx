"use client"

import * as React from "react"
import { GripVerticalIcon } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import {
  Kanban,
  KanbanBoard,
  KanbanColumn,
  KanbanColumnHandle,
  KanbanItem,
} from "@/registry/components/kanban"

type Task = { id: string; title: string }

const titles: Record<string, string> = {
  todo: "To do",
  doing: "In progress",
  done: "Done",
}

export default function KanbanDemo() {
  const [columns, setColumns] = React.useState<Record<string, Task[]>>({
    todo: [
      { id: "t1", title: "Write release notes" },
      { id: "t2", title: "Audit RBAC permissions" },
    ],
    doing: [{ id: "t3", title: "Migrate billing to Stripe" }],
    done: [{ id: "t4", title: "SSO with Okta" }],
  })

  return (
    <Kanban
      value={columns}
      onValueChange={setColumns}
      getItemValue={(task) => task.id}
      getItemLabel={(task) => task.title}
      getColumnLabel={(column) => titles[column] ?? column}
    >
      <KanbanBoard<Task> className="w-full flex-col gap-3 sm:flex-row">
        {(value) =>
          Object.entries(value).map(([column, tasks]) => (
            <KanbanColumn key={column} value={column} className="sm:w-56">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">{titles[column]}</span>
                <KanbanColumnHandle
                  aria-label={`Move ${titles[column]} column`}
                  className={buttonVariants({
                    variant: "ghost",
                    size: "icon-sm",
                  })}
                >
                  <GripVerticalIcon />
                </KanbanColumnHandle>
              </div>
              {tasks.map((task) => (
                <KanbanItem
                  key={task.id}
                  value={task.id}
                  className="rounded-md border bg-card p-3 text-sm shadow-xs"
                >
                  {task.title}
                </KanbanItem>
              ))}
            </KanbanColumn>
          ))
        }
      </KanbanBoard>
    </Kanban>
  )
}
