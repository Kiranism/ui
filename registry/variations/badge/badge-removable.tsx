/**
 * @title Removable badge
 * @description Remove a filter badge using a named keyboard-focusable action.
 * @tags status, filters
 */
"use client"

import * as React from "react"
import { keepFocus } from "@ui-sdk/core"
import { XIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function RemovableBadge() {
  const [visible, setVisible] = React.useState(true)

  const action = React.useRef<HTMLButtonElement>(null)

  function updateVisible(next: boolean) {
    setVisible(next)
    keepFocus(() => action.current ?? undefined)
  }

  return visible ? (
    <Badge className="gap-1 overflow-visible pe-0.5">
      Revenue
      <Button
        ref={action}
        type="button"
        variant="ghost"
        size="icon-xs"
        className="size-5 rounded-full text-inherit hover:bg-primary-foreground/15 hover:text-inherit"
        aria-label="Remove Revenue filter"
        onClick={() => updateVisible(false)}
      >
        <XIcon aria-hidden="true" />
      </Button>
    </Badge>
  ) : (
    <Button
      ref={action}
      type="button"
      size="sm"
      variant="outline"
      onClick={() => updateVisible(true)}
    >
      Restore Revenue filter
    </Button>
  )
}
