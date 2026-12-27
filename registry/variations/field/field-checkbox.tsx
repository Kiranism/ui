/**
 * @title Field with a checkbox
 * @description Click the field label or activate the control directly.
 * @tags form, controls
 */
"use client"

import { useId } from "react"
import { Field, FieldLabel } from "@/components/ui/field"
import { Checkbox } from "@/components/ui/checkbox"

export default function Example() {
  const id = useId()
  return (
    <Field orientation="horizontal" className="max-w-sm">
      <Checkbox id={id} />
      <FieldLabel htmlFor={id}>Accept terms and conditions</FieldLabel>
    </Field>
  )
}
