"use client"

import { Badge } from "@/components/ui/badge"
import { TableCell } from "@/components/ui/table"
import {
  DataTable,
  cardTableClass,
  type DataColumn,
} from "@/registry/components/data-table"
import { cn } from "@/lib/utils"

const projects = [
  {
    id: "website",
    name: "Website redesign",
    status: "Paid",
    team: "Frontend team",
    budget: 12500,
  },
  {
    id: "mobile",
    name: "Mobile app",
    status: "Unpaid",
    team: "Mobile team",
    budget: 8750,
  },
  {
    id: "api",
    name: "API integration",
    status: "Pending",
    team: "Backend team",
    budget: 5200,
  },
  {
    id: "database",
    name: "Database migration",
    status: "Paid",
    team: "DevOps team",
    budget: 3800,
  },
  {
    id: "dashboard",
    name: "User dashboard",
    status: "Paid",
    team: "UX team",
    budget: 7200,
  },
  {
    id: "audit",
    name: "Security audit",
    status: "Failed",
    team: "Security team",
    budget: 2100,
  },
]

type Project = (typeof projects)[number]
const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
})
const totalBudget = projects.reduce(
  (total, project) => total + project.budget,
  0
)

function StatusBadge({ status }: { status: string }) {
  const dot =
    status === "Paid"
      ? "bg-primary"
      : status === "Failed"
        ? "bg-destructive"
        : status === "Pending"
          ? "bg-primary/55"
          : "bg-muted-foreground"
  return (
    <Badge variant="outline">
      <span aria-hidden="true" className={cn("size-1.5 rounded-full", dot)} />
      {status}
    </Badge>
  )
}

const projectColumns: DataColumn<Project>[] = [
  {
    key: "name",
    header: "Project",
    cell: (row) => <span className="font-medium">{row.name}</span>,
  },
  {
    key: "status",
    header: "Status",
    cell: (row) => <StatusBadge status={row.status} />,
  },
  { key: "team", header: "Team" },
  {
    key: "budget",
    header: "Budget",
    align: "right",
    cell: (row) => (
      <span className="block text-right tabular-nums">
        {currency.format(row.budget)}
      </span>
    ),
  },
]

function ProjectBudgetTable({
  selectable = false,
  card = false,
  caption = false,
}: {
  selectable?: boolean
  card?: boolean
  caption?: boolean
}) {
  return (
    <DataTable
      label="Project budgets"
      caption={caption ? "Current project budgets" : undefined}
      rows={projects}
      columns={projectColumns}
      className={card ? cardTableClass : undefined}
      rowLabel={(project) => project.name}
      selectAllLabel={selectable ? "Select all projects" : undefined}
      footer={(visible, count) =>
        visible.some((column) => column.key === "budget") ? (
          <>
            <TableCell colSpan={count - 1}>Total budget</TableCell>
            <TableCell className="text-right tabular-nums">
              {currency.format(totalBudget)}
            </TableCell>
          </>
        ) : (
          <TableCell colSpan={count}>
            Total budget {currency.format(totalBudget)}
          </TableCell>
        )
      }
    />
  )
}

export { ProjectBudgetTable }
