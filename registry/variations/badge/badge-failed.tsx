/**
 * @title Failed status badge
 * @description Denote a failed payment with a destructive-colored status dot and label.
 * @tags status, billing
 */
import { Badge } from "@/components/ui/badge"

export default function InvoiceStatusBadge() {
  return (
    <Badge variant="secondary" className="gap-1.5 tabular-nums">
      <span
        aria-hidden="true"
        className="size-1.5 rounded-full bg-destructive"
      />
      Payment failed
    </Badge>
  )
}
