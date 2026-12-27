/**
 * @title Information badge
 * @description Distinguish an informational status with a tinted badge.
 * @tags status, display
 */
import { Badge } from "@/components/ui/badge"

export default function StatusBadge() {
  return (
    <Badge className="border-chart-1/30 bg-chart-1/12 text-foreground">
      For review
    </Badge>
  )
}
