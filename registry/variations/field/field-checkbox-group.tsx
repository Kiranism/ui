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
} from "@ui-sdk/react/field"
import { CheckboxGroup } from "@ui-sdk/react/checkbox"
import { Checkbox } from "@/components/ui/checkbox"

export default function Example() {
  const legend = useId()
  const hint = useId()
  return (
    <FieldSet className="grid w-full max-w-sm gap-2">
      <FieldLegend id={legend} className="mb-2 text-sm font-medium">
        Frameworks
      </FieldLegend>
      <CheckboxGroup
        aria-labelledby={legend}
        aria-describedby={hint}
        defaultValue={["React"]}
        className="grid gap-2"
      >
        {["React", "Vue", "Svelte"].map((option) => (
          <Field className="flex items-center gap-2" key={option}>
            <Checkbox id={`${legend}-${option}`} value={option} />
            <FieldLabel
              className="text-sm font-medium"
              htmlFor={`${legend}-${option}`}
            >
              {option}
            </FieldLabel>
          </Field>
        ))}
      </CheckboxGroup>
      <FieldDescription className="text-sm text-muted-foreground" id={hint}>
        Select all frameworks you use.
      </FieldDescription>
    </FieldSet>
  )
}
