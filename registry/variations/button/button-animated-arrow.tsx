/**
 * @title Button with an animated arrow
 * @description Move a trailing arrow slightly on hover while honoring reduced motion.
 * @tags controls, navigation
 */
"use client"

import { Button } from "@/components/ui/button"

import { ArrowRightIcon } from "lucide-react"

export default function AnimatedArrowButton() {
  return (
    <Button render={<a href="https://ui-sdk.dev/docs" />}>
      Get started
      <ArrowRightIcon
        aria-hidden="true"
        className="motion-safe:transition-transform motion-safe:group-hover/button:translate-x-0.5 rtl:rotate-180 motion-safe:rtl:group-hover/button:-translate-x-0.5"
      />
    </Button>
  )
}
