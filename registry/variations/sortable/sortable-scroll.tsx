/**
 * @title Long list that scrolls
 * @description A backlog in a scrolling panel: the drag shows a copy above the page and scrolls the panel near its edges.
 * @tags backlog, preview
 */
"use client"

import * as React from "react"

import { Badge } from "@/components/ui/badge"
import {
  Sortable,
  SortableItem,
  SortableList,
} from "@/registry/components/sortable"

type Issue = { id: string; title: string; points: number }

const initial: Issue[] = [
  "Retry failed webhooks",
  "Paginate audit log",
  "Invoice PDF branding",
  "Bulk archive projects",
  "Slack alerts for churn risk",
  "Rate limit public API",
  "Dark mode charts",
  "Import from HubSpot",
  "Two-step approvals",
  "Usage alerts by email",
  "Team-level budgets",
  "Custom fields on deals",
].map((title, index) => ({
  id: `ENG-${140 + index}`,
  title,
  points: [1, 2, 3, 5, 8][index % 5]!,
}))

export default function SortableScrollVariation() {
  const [issues, setIssues] = React.useState(initial)
  return (
    <Sortable
      preview
      value={issues}
      onValueChange={setIssues}
      getItemValue={(issue) => issue.id}
      getItemLabel={(issue) => issue.title}
    >
      <SortableList<Issue>
        aria-label="Backlog"
        className="h-72 w-full max-w-md overflow-y-auto overscroll-contain rounded-xl border p-2"
      >
        {(order) =>
          order.map((issue) => (
            <SortableItem key={issue.id} value={issue.id}>
              <span className="w-16 font-mono text-xs text-muted-foreground">
                {issue.id}
              </span>
              <span className="flex-1 truncate">{issue.title}</span>
              <Badge variant="secondary" className="tabular-nums">
                {issue.points}
              </Badge>
            </SortableItem>
          ))
        }
      </SortableList>
    </Sortable>
  )
}
