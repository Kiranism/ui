/**
 * @title Destructive badge
 * @description Mark a label associated with destructive or urgent activity.
 * @tags status, display
 */
import { Badge } from "@/components/ui/badge"

export default function StatusBadge() {
  return <Badge variant="destructive">Deletion scheduled</Badge>
}
