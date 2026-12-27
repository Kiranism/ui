/**
 * @title Badge with an icon
 * @description Pair a decorative check mark with a clear verification label.
 * @tags status, display
 */
import { BadgeCheck } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export default function VerifiedDomain() {
  return (
    <Badge variant="secondary" className="gap-1">
      <BadgeCheck className="size-3.5" aria-hidden="true" />
      Domain verified
    </Badge>
  )
}
