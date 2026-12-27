/**
 * @title Success badge
 * @description Indicate a positive outcome with a distinct semantic tint.
 * @tags status, display
 */
import { Badge } from "@/components/ui/badge"

export default function StatusBadge() {
  return (
    <Badge className="border-chart-3/30 bg-chart-3/12 text-foreground">
      Approved
    </Badge>
  )
}
