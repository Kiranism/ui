/**
 * @title Input with an optional label
 * @description Show that a label's field may be left empty.
 * @tags form, settings
 */
"use client"

import { Input } from "@/components/ui/input"

import { useId } from "react"

export default function LabeledEmailInput() {
  const id = useId()
  return (
    <div className="grid w-full max-w-xs gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        Contact email{" "}
        <span className="font-normal text-muted-foreground">(optional)</span>
      </label>
      <Input id={id} type="email" placeholder="you@example.com" />
    </div>
  )
}
