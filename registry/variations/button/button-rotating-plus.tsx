/**
 * @title Rotating plus button
 * @description Rotate a plus icon into a close symbol when the floating action is pressed.
 * @tags controls, motion
 */
"use client"

import { Toggle } from "@ui-sdk/react/toggle"
import { buttonVariants } from "@/components/ui/button"

import * as React from "react"
import { PlusIcon } from "lucide-react"

export default function RotatingPlusButton() {
  const [open, setOpen] = React.useState(false)

  return (
    <Toggle
      className={buttonVariants({
        size: "icon-lg",
        variant: "outline",
        className: "rounded-full",
      })}
      aria-label="Toggle quick actions"
      pressed={open}
      onPressedChange={setOpen}
    >
      <PlusIcon
        aria-hidden="true"
        className="group-aria-pressed/button:rotate-[135deg] motion-safe:transition-transform motion-safe:duration-300"
      />
    </Toggle>
  )
}
