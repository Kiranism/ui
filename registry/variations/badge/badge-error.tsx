/**
 * @title Error badge
 * @description Signal an error with a destructive tint and border.
 * @tags status, display
 */
import { Badge } from "@/components/ui/badge"

export default function StatusBadge() {
  return (
    <Badge variant="destructive" className="border-destructive/35">
      Sync error
    </Badge>
  )
}
