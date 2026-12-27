/**
 * @title Textarea with a required label
 * @description Mark the textarea as required visibly and through native validation.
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
        <span aria-hidden="true" className="text-destructive">
          *
        </span>
      </label>
      <Textarea id={id} placeholder="Write a message" required />
    </div>
  )
}
