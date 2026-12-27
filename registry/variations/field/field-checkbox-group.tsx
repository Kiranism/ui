/**
 * @title Field with a checkbox group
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
import { CheckboxGroup } from "@ui-sdk/react/checkbox"
import { Checkbox } from "@/components/ui/checkbox"

export default function Example() {
  const legend = useId()
  const hint = useId()
  return (
    <FieldSet className="w-full max-w-sm">
      <FieldLegend id={legend} variant="label">
        Frameworks
      </FieldLegend>
      <CheckboxGroup
        aria-labelledby={legend}
        aria-describedby={hint}
        defaultValue={["React"]}
        className="grid gap-2"
      >
        {["React", "Vue", "Svelte"].map((option) => (
          <Field orientation="horizontal" key={option}>
            <Checkbox id={`${legend}-${option}`} value={option} />
            <FieldLabel htmlFor={`${legend}-${option}`}>{option}</FieldLabel>
          </Field>
        ))}
      </CheckboxGroup>
      <FieldDescription id={hint}>
        Select all frameworks you use.
      </FieldDescription>
    </FieldSet>
  )
}
