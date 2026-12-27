/**
 * @title Pending status badge
 * @description Denote an invoice awaiting payment with a status dot and label.
 * @tags status, billing
 */
import { Badge } from "@/components/ui/badge"

export default function InvoiceStatusBadge() {
  return (
    <Badge variant="outline">
      <span aria-hidden="true" className="size-1.5 rounded-full bg-chart-4" />
      Pending
    </Badge>
  )
}
