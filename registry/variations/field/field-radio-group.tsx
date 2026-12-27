/**
 * @title Field with a radio group
 * @description Group related choices under a shared legend and give each control a label.
 * @tags form, controls
 */
"use client"

import { useId } from "react"
import {
  FieldSet,
  FieldLegend,
  FieldLabel,
  Field,
  FieldDescription,
} from "@/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export default function Example() {
  const legend = useId()
  const hint = useId()
  return (
    <FieldSet className="w-full max-w-sm">
      <FieldLegend id={legend} variant="label">
        Choose a plan
      </FieldLegend>
      <RadioGroup
        aria-labelledby={legend}
        aria-describedby={hint}
        defaultValue="Free"
        className="grid gap-2"
      >
        {["Free", "Pro", "Enterprise"].map((option) => (
          <Field orientation="horizontal" key={option}>
            <RadioGroupItem id={`${legend}-${option}`} value={option} />
            <FieldLabel htmlFor={`${legend}-${option}`}>{option}</FieldLabel>
          </Field>
        ))}
      </RadioGroup>
      <FieldDescription id={hint}>
        Choose a subscription for this workspace.
      </FieldDescription>
    </FieldSet>
  )
}
