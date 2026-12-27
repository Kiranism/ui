/**
 * @title Textarea with an optional label
 * @description Make it clear that a multiline field can be left empty.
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
        Message{" "}
        <span className="font-normal text-muted-foreground">(optional)</span>
      </label>
      <Textarea id={id} placeholder="Write a message" />
    </div>
  )
}
