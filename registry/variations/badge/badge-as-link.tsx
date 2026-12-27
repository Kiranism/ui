/**
 * @title Badge link
 * @description Render a styled badge as a real, keyboard-focusable link.
 * @tags status, navigation
 */
import { Badge } from "@/components/ui/badge"

export default function LinkedBadge() {
  return <Badge render={<a href="/changelog" />}>Release notes</Badge>
}
