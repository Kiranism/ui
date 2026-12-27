/**
 * @title Input with a visible label
 * @description Associate a visible label with an email input.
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
        Contact email
      </label>
      <Input id={id} type="email" placeholder="you@example.com" />
    </div>
  )
}
