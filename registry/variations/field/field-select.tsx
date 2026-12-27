/**
 * @title Field with a select
 * @description Select a country through a labeled field with an optional hint.
 * @tags form, controls
 */
"use client"

import { useId } from "react"
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"

export default function Example() {
  const id = useId()
  const hintId = useId()
  const labelId = useId()
  return (
    <Field className="max-w-sm">
      <FieldLabel htmlFor={id}>
        <span id={labelId}>Country</span>
      </FieldLabel>
      <Select>
        <SelectTrigger
          id={id}
          aria-labelledby={labelId}
          aria-describedby={hintId}
        >
          <SelectValue placeholder="Select a country" />
        </SelectTrigger>
        <SelectContent>
          {["United States", "United Kingdom", "Canada", "Australia"].map(
            (country) => (
              <SelectItem key={country} value={country}>
                {country}
              </SelectItem>
            )
          )}
        </SelectContent>
      </Select>
      <FieldDescription id={hintId}>This field is optional.</FieldDescription>
    </Field>
  )
}
