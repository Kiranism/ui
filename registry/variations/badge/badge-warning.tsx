/**
 * @title Warning badge
 * @description Call attention to a warning with a subtle warm tint.
 * @tags status, display
 */
import { Badge } from "@/components/ui/badge"

export default function StatusBadge() {
  return (
    <Badge className="border-chart-4/35 bg-chart-4/15 text-foreground">
      Expires soon
    </Badge>
  )
}
