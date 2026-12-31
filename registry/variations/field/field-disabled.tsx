/**
 * @title Disabled field
 * @description Show an unavailable email input with its explanation.
 * @tags form, controls
 */
"use client"

import { Field, FieldLabel, FieldDescription } from "@ui-sdk/react/field"
import { Input } from "@/components/ui/input"

export default function Example() {
  return (
    <Field className="grid w-full max-w-sm gap-2" disabled>
      <FieldLabel className="text-sm font-medium">Email</FieldLabel>
      <Input type="email" placeholder="Enter your email" disabled />
      <FieldDescription className="text-sm text-muted-foreground">
        Only an administrator can update this email.
      </FieldDescription>
    </Field>
  )
}
