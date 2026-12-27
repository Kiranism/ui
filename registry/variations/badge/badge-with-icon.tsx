/**
 * @title Badge with an icon
 * @description Pair a decorative check mark with a clear verification label.
 * @tags status, display
 */
import { Badge } from "@/components/ui/badge"

import { CheckIcon } from "lucide-react"

export default function IconBadge() {
  return (
    <Badge variant="outline">
      <CheckIcon aria-hidden="true" />
      Verified
    </Badge>
  )
}
