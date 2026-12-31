/**
 * @title Expandable sales list
 * @description Keep recent customers visible and reveal the rest of the list on demand.
 * @tags dashboard, disclosure, payments
 */
"use client"
import * as React from "react"
import { Button } from "@/components/ui/button"
import { RecentSales } from "@/registry/components/recent-sales"

const sales = [
  { name: "Theo Park", email: "theo@example.com", amount: "$128" },
  { name: "Isha Roy", email: "isha@example.com", amount: "$49" },
  { name: "Luis Silva", email: "luis@example.com", amount: "$90" },
  { name: "Aya Kent", email: "aya@example.com", amount: "$156" },
  { name: "Alex Lee", email: "alex@example.com", amount: "$19" },
]
export default function RecentSalesExpandable() {
  const [expanded, setExpanded] = React.useState(false)
  const visible = expanded ? sales : sales.slice(0, 2)
  return (
    <RecentSales
      className="w-full max-w-md"
      description={"Showing " + visible.length + " of " + sales.length}
      action={
        <Button
          variant="outline"
          size="xs"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Show less" : "Show all"}
        </Button>
      }
      sales={visible}
    />
  )
}
