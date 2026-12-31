/**
 * @title Filter records with counts
 * @description Show counts for each status and update the matching orders as selections change.
 * @tags filter, dashboard, counts
 */
"use client"
import * as React from "react"
import { buttonVariants } from "@/components/ui/button"
import {
  Faceted,
  FacetedClear,
  FacetedContent,
  FacetedEmpty,
  FacetedInput,
  FacetedItem,
  FacetedItemIndicator,
  FacetedList,
  FacetedTrigger,
  FacetedValue,
} from "@/registry/components/faceted"

const orders = [
  { id: "ORD-105", status: "Shipped" },
  { id: "ORD-104", status: "Pending" },
  { id: "ORD-103", status: "Shipped" },
  { id: "ORD-102", status: "Returned" },
  { id: "ORD-101", status: "Pending" },
]
const statuses = Array.from(new Set(orders.map((o) => o.status)), (status) => ({
  label: status,
  value: status,
  count: orders.filter((o) => o.status === status).length,
}))
export default function FacetedWithCounts() {
  const [selected, setSelected] = React.useState(["Shipped"])
  const visible = orders.filter(
    (o) => !selected.length || selected.includes(o.status)
  )
  return (
    <div className="grid w-full max-w-xs gap-3 text-sm">
      <div className="flex items-center justify-between gap-2">
        <Faceted
          multiple
          items={statuses}
          value={selected}
          onValueChange={(next) => setSelected(next ?? [])}
        >
          <FacetedTrigger
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            <FacetedValue>
              {(items) =>
                items.length ? "Status (" + items.length + ")" : "All statuses"
              }
            </FacetedValue>
          </FacetedTrigger>
          <FacetedContent>
            <FacetedInput
              aria-label="Search statuses"
              placeholder="Find status"
            />
            <FacetedList>
              <FacetedEmpty>No matching status</FacetedEmpty>
              {statuses.map(({ value, count }) => (
                <FacetedItem key={value} value={value}>
                  {value}
                  <FacetedItemIndicator>{count}</FacetedItemIndicator>
                </FacetedItem>
              ))}
            </FacetedList>
            <FacetedClear>Clear statuses</FacetedClear>
          </FacetedContent>
        </Faceted>
        <span role="status" className="text-xs text-muted-foreground">
          {visible.length} of {orders.length} orders
        </span>
      </div>
      <ul className="divide-y rounded-lg border">
        {visible.map((order) => (
          <li key={order.id} className="flex justify-between gap-2 px-3 py-2">
            <span className="font-mono">{order.id}</span>
            <span className="text-muted-foreground">{order.status}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
