/**
 * @title Field with a switch
 * @description Click the field label or activate the control directly.
 * @tags form, controls
 */
"use client"

import { Field, FieldLabel } from "@ui-sdk/react/field"
import { Switch } from "@/components/ui/switch"

export default function Example() {
  return (
    <Field className="flex w-full max-w-sm items-center gap-2">
      <Switch />
      <FieldLabel className="text-sm font-medium">
        Email notifications
      </FieldLabel>
    </Field>
  )
}
