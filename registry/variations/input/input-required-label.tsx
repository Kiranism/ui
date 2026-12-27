/**
 * @title Input with a required label
 * @description Mark the email input as required in its label and native constraint.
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
        <span aria-hidden="true" className="text-destructive">
          *
        </span>
      </label>
      <Input id={id} type="email" placeholder="you@example.com" required />
    </div>
  )
}
