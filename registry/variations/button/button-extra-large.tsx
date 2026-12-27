/**
 * @title Extra-large button
 * @description Give a primary action a tall target and larger text.
 * @tags controls, layout
 */
"use client"

import { Button } from "@/components/ui/button"

export default function ButtonExample() {
  return (
    <Button size="lg" className="h-12 px-5 text-base">
      Continue
    </Button>
  )
}
