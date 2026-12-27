/**
 * @title Textarea with a visible label
 * @description Associate a label with a multiline input.
 * @tags form, settings
 */
"use client"

import { Textarea } from "@/registry/components/ui-sdk-textarea"

import { useId } from "react"

export default function LabeledTextarea() {
  const id = useId()
  return (
    <div className="grid w-full max-w-sm gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        Message
      </label>
      <Textarea id={id} placeholder="Write a message" />
    </div>
  )
}
