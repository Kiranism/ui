"use client"

import * as React from "react"

import {
  Sortable,
  SortableItem,
  SortableList,
} from "@/registry/components/sortable"

type Priority = { id: string; title: string; owner: string }

const initial: Priority[] = [
  { id: "billing", title: "Usage-based billing", owner: "Maya" },
  { id: "sso", title: "SAML single sign-on", owner: "Arjun" },
  { id: "exports", title: "Scheduled CSV exports", owner: "Lena" },
  { id: "audit", title: "Audit log retention", owner: "Tomás" },
  { id: "mobile", title: "Mobile approvals", owner: "Priya" },
]

export default function SortableDemo() {
  const [items, setItems] = React.useState(initial)
  return (
    <Sortable
      value={items}
      onValueChange={setItems}
      getItemValue={(item) => item.id}
      getItemLabel={(item) => item.title}
    >
      <SortableList<Priority>
        aria-label="Q1 priorities"
        className="w-full max-w-sm"
      >
        {(order) =>
          order.map((item, index) => (
            <SortableItem key={item.id} value={item.id}>
              <span className="w-4 text-xs text-muted-foreground tabular-nums">
                {index + 1}
              </span>
              <span className="flex-1 truncate font-medium">{item.title}</span>
              <span className="text-xs text-muted-foreground">
                {item.owner}
              </span>
            </SortableItem>
          ))
        }
      </SortableList>
    </Sortable>
  )
}
