/**
 * @title Badge with a label and count
 * @description Put a visually distinct numeric count after the badge label.
 * @tags status, notifications
 */
import { Badge } from "@/components/ui/badge"

export default function BadgeLabelWithCount() {
  return (
    <Badge variant="outline">
      Notifications{" "}
      <span className="font-semibold text-primary tabular-nums">5</span>
    </Badge>
  )
}
