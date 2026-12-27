/**
 * @title Like button with count
 * @description Toggle a reaction and update its adjacent count.
 * @tags controls, social
 */
"use client"

import { Toggle } from "@ui-sdk/react/toggle"
import { buttonVariants } from "@/components/ui/button"

import * as React from "react"
import { ThumbsUpIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"

export default function CountedReactionButton() {
  const [active, setActive] = React.useState(false)
  const countId = React.useId()
  const count = 18 + Number(active)
  return (
    <Toggle
      className={buttonVariants({
        variant: "outline",
      })}
      aria-label="Like"
      aria-describedby={countId}
      pressed={active}
      onPressedChange={setActive}
    >
      <ThumbsUpIcon
        aria-hidden="true"
        className={active ? "fill-current" : undefined}
        data-icon="inline-start"
      />
      Like
      <Badge
        id={countId}
        variant="secondary"
        className="h-4 px-1.5 tabular-nums"
      >
        <span aria-hidden="true">{count}</span>
        <span className="sr-only">{count} likes</span>
      </Badge>
    </Toggle>
  )
}
