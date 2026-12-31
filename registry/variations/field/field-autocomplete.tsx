/**
 * @title Field with autocomplete
 * @description Search fruit suggestions from a labeled input with a hint.
 * @tags form, controls
 */
"use client"

import { Field, FieldLabel, FieldDescription } from "@ui-sdk/react/field"
import {
  Autocomplete,
  AutocompleteInput,
  AutocompleteContent,
  AutocompleteList,
  AutocompleteEmpty,
} from "@/registry/components/autocomplete"

export default function Example() {
  return (
    <Field className="grid w-full max-w-sm gap-2">
      <FieldLabel className="text-sm font-medium">Fruits</FieldLabel>
      <Autocomplete
        items={[
          "Apple",
          "Banana",
          "Orange",
          "Grape",
          "Strawberry",
          "Mango",
          "Pineapple",
          "Kiwi",
          "Peach",
          "Pear",
        ]}
      >
        <AutocompleteInput placeholder="Search fruit…" />
        <AutocompleteContent>
          <AutocompleteEmpty>No fruit found.</AutocompleteEmpty>
          <AutocompleteList />
        </AutocompleteContent>
      </Autocomplete>
      <FieldDescription className="text-sm text-muted-foreground">
        Select a fruit from the suggestions.
      </FieldDescription>
    </Field>
  )
}
