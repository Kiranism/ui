"use client"

import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Textarea } from "@/registry/components/ui-sdk-textarea"

export default function UiSdkTextareaDemo() {
  return (
    <Field className="w-full max-w-sm">
      <FieldLabel htmlFor="textarea-demo">Message</FieldLabel>
      <Textarea id="textarea-demo" placeholder="Type your message here" />
      <FieldDescription>Agents can read and fill this one.</FieldDescription>
    </Field>
  )
}
