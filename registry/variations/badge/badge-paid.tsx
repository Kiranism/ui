/**
 * @title Paid status badge
 * @description Denote a paid invoice with a status dot plus a readable label.
 * @tags status, billing
 */
import { Badge } from "@/components/ui/badge"

export default function InvoiceStatusBadge() {
  return (
    <Badge variant="secondary" className="gap-1.5 tabular-nums">
      <span aria-hidden="true" className="size-1.5 rounded-full bg-chart-3" />
      Invoice paid
    </Badge>
  )
}
