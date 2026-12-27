/**
 * @title Count badge
 * @description Display a compact numeric count with a text equivalent.
 * @tags status, display
 */
import { Badge } from "@/components/ui/badge"

export default function StatusBadge() {
  return (
    <Badge className="min-w-5 rounded-full px-1 tabular-nums">
      <span aria-hidden="true">7</span>
      <span className="sr-only">7 unread messages</span>
    </Badge>
  )
}
