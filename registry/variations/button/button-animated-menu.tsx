/**
 * @title Animated hamburger button
 * @description Morph three menu lines into a close icon when pressed.
 * @tags controls, motion
 */
"use client"

import { Toggle } from "@ui-sdk/react/toggle"
import { buttonVariants } from "@/components/ui/button"

import * as React from "react"

export default function AnimatedHamburgerButton() {
  const [open, setOpen] = React.useState(false)

  return (
    <Toggle
      className={buttonVariants({
        size: "icon",
        variant: "outline",
      })}
      aria-label="Toggle menu icon"
      pressed={open}
      onPressedChange={setOpen}
    >
      <span
        aria-hidden="true"
        className="relative grid size-4 place-items-center"
      >
        <span className="absolute h-px w-full -translate-y-1.5 rounded-full bg-current group-aria-pressed/button:translate-y-0 group-aria-pressed/button:rotate-45 motion-safe:transition-transform" />
        <span className="absolute h-px w-full rounded-full bg-current group-aria-pressed/button:opacity-0 motion-safe:transition-opacity" />
        <span className="absolute h-px w-full translate-y-1.5 rounded-full bg-current group-aria-pressed/button:translate-y-0 group-aria-pressed/button:-rotate-45 motion-safe:transition-transform" />
      </span>
    </Toggle>
  )
}
