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
} from "@ui-sdk/react/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export default function Example() {
  const legend = useId()
  const hint = useId()
  return (
    <FieldSet className="grid w-full max-w-sm gap-2">
      <FieldLegend id={legend} className="mb-2 text-sm font-medium">
        Choose a plan
      </FieldLegend>
      <RadioGroup
        aria-labelledby={legend}
        aria-describedby={hint}
        defaultValue="Free"
        className="grid gap-2"
      >
        {["Free", "Pro", "Enterprise"].map((option) => (
          <Field className="flex items-center gap-2" key={option}>
            <RadioGroupItem id={`${legend}-${option}`} value={option} />
            <FieldLabel
              className="text-sm font-medium"
              htmlFor={`${legend}-${option}`}
            >
              {option}
            </FieldLabel>
          </Field>
        ))}
      </RadioGroup>
      <FieldDescription className="text-sm text-muted-foreground" id={hint}>
        Choose a subscription for this workspace.
      </FieldDescription>
    </FieldSet>
  )
}
