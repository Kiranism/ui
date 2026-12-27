/**
 * @title Field with autocomplete
 * @description Search fruit suggestions from a labeled input with a hint.
 * @tags form, controls
 */
"use client"

import { useId } from "react"
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field"
import {
  Autocomplete,
  AutocompleteInput,
  AutocompleteContent,
  AutocompleteList,
  AutocompleteEmpty,
} from "@/registry/components/autocomplete"

export default function Example() {
  const id = useId()
  const hintId = useId()

  return (
    <Field className="max-w-sm">
      <FieldLabel htmlFor={id}>Fruits</FieldLabel>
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
        <AutocompleteInput
          id={id}
          aria-describedby={hintId}
          placeholder="Search fruit…"
        />
        <AutocompleteContent>
          <AutocompleteEmpty>No fruit found.</AutocompleteEmpty>
          <AutocompleteList />
        </AutocompleteContent>
      </Autocomplete>
      <FieldDescription id={hintId}>
        Select a fruit from the suggestions.
      </FieldDescription>
    </Field>
  )
}
