/**
 * @title Column order
 * @description Table columns as chips in a row, with Name fixed in front: drag or use Left and Right to order the rest.
 * @tags table, horizontal
 */
"use client"

import * as React from "react"
import { LockIcon } from "lucide-react"

import {
  Sortable,
  SortableItem,
  SortableList,
} from "@/registry/components/sortable"

type Column = { id: string; label: string }

const initial: Column[] = [
  { id: "status", label: "Status" },
  { id: "owner", label: "Owner" },
  { id: "amount", label: "Amount" },
  { id: "updated", label: "Updated" },
]

export default function SortableColumnsVariation() {
  const [columns, setColumns] = React.useState(initial)
  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <div className="flex flex-wrap items-center gap-1.5">
        {/* The first column stays first, so it sits outside the list. */}
        <span className="inline-flex items-center gap-1.5 rounded-full border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
          <LockIcon className="size-3" aria-hidden />
          Name
        </span>
        <Sortable
          orientation="horizontal"
          value={columns}
          onValueChange={setColumns}
          getItemValue={(column) => column.id}
          getItemLabel={(column) => column.label}
        >
          <SortableList<Column>
            aria-label="Column order"
            className="flex-wrap gap-1.5"
          >
            {(order) =>
              order.map((column) => (
                <SortableItem
                  key={column.id}
                  value={column.id}
                  className="rounded-full px-3 py-1 text-xs font-medium"
                >
                  {column.label}
                </SortableItem>
              ))
            }
          </SortableList>
        </Sortable>
      </div>
      <p className="text-xs text-muted-foreground">
        Table shows: Name, {columns.map((column) => column.label).join(", ")}
      </p>
    </div>
  )
}
