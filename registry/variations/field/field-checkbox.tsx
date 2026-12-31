/**
 * @title Field with a checkbox
 * @description Click the field label or activate the control directly.
 * @tags form, controls
 */
"use client"

import { Field, FieldLabel } from "@ui-sdk/react/field"
import { Checkbox } from "@/components/ui/checkbox"

export default function Example() {
  return (
    <Field className="flex w-full max-w-sm items-center gap-2">
      <Checkbox />
      <FieldLabel className="text-sm font-medium">
        Accept terms and conditions
      </FieldLabel>
    </Field>
  )
}
