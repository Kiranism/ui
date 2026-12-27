"use client"

import * as React from "react"
import { ChevronLeftIcon, ChevronRightIcon, LockIcon } from "lucide-react"

import {
  TransferList,
  TransferListBoard,
  TransferListItem,
  TransferListList,
  TransferListMove,
} from "@/registry/components/transfer-list"

type Column = { id: string; label: string }

const initial: Record<string, Column[]> = {
  hidden: [
    { id: "region", label: "Region" },
    { id: "plan", label: "Plan" },
    { id: "seats", label: "Seats" },
  ],
  shown: [
    { id: "name", label: "Name" },
    { id: "owner", label: "Owner" },
    { id: "mrr", label: "MRR" },
    { id: "renewal", label: "Renewal" },
  ],
}

const titles: Record<string, string> = {
  hidden: "Hidden",
  shown: "Shown",
}

export default function TransferListDemo() {
  const [columns, setColumns] = React.useState(initial)
  return (
    <TransferList
      value={columns}
      onValueChange={setColumns}
      getItemValue={(column) => column.id}
      getItemLabel={(column) => column.label}
      listLabels={{ hidden: "Hidden columns", shown: "Shown columns" }}
      // Name can move up and down but never be hidden.
      accepts={(column, list) => column.id !== "name" || list === "shown"}
    >
      <TransferListBoard<Column>
        aria-label="Table columns"
        className="w-full max-w-lg"
      >
        {(lists) =>
          Object.entries(lists).map(([list, items]) => (
            <div key={list} className="flex flex-col gap-1.5">
              <span
                id={`columns-${list}`}
                className="px-1 text-xs font-medium text-muted-foreground"
              >
                {titles[list]} ({items.length})
              </span>
              <TransferListList
                value={list}
                aria-labelledby={`columns-${list}`}
              >
                {items.map((column) => (
                  <TransferListItem key={column.id} value={column.id}>
                    {column.id === "name" && (
                      <LockIcon
                        aria-hidden
                        className="size-3 text-muted-foreground"
                      />
                    )}
                    {column.label}
                    <TransferListMove
                      to={list === "shown" ? "hidden" : "shown"}
                      aria-label={
                        list === "shown"
                          ? `Hide ${column.label}`
                          : `Show ${column.label}`
                      }
                    >
                      {list === "shown" ? (
                        <ChevronLeftIcon />
                      ) : (
                        <ChevronRightIcon />
                      )}
                    </TransferListMove>
                  </TransferListItem>
                ))}
              </TransferListList>
            </div>
          ))
        }
      </TransferListBoard>
    </TransferList>
  )
}
