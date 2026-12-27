/**
 * @title Field with a switch
 * @description Click the field label or activate the control directly.
 * @tags form, controls
 */
"use client"

import { useId } from "react"
import { Field, FieldLabel } from "@/components/ui/field"
import { Switch } from "@/components/ui/switch"

export default function Example() {
  const id = useId()
  return (
    <Field orientation="horizontal" className="max-w-sm">
      <Switch id={id} />
      <FieldLabel htmlFor={id}>Email notifications</FieldLabel>
    </Field>
  )
}
