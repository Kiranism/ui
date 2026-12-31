/**
 * @title Field with a select
 * @description Select a country through a labeled field with an optional hint.
 * @tags form, controls
 */
"use client"

import { Field, FieldLabel, FieldDescription } from "@ui-sdk/react/field"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"

export default function Example() {
  return (
    <Field className="grid w-full max-w-sm gap-2">
      <FieldLabel className="text-sm font-medium">Country</FieldLabel>
      <Select>
        <SelectTrigger>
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
      <FieldDescription className="text-sm text-muted-foreground">
        This field is optional.
      </FieldDescription>
    </Field>
  )
}
