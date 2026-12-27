/**
 * @title Field with a combobox
 * @description Pick one fruit from a searchable and labeled combobox.
 * @tags form, controls
 */
"use client"

import { useId } from "react"
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field"
import {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxEmpty,
} from "@/components/ui/combobox"

export default function Example() {
  const id = useId()
  const hintId = useId()

  return (
    <Field className="max-w-sm">
      <FieldLabel htmlFor={id}>Fruit</FieldLabel>
      <Combobox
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
        <ComboboxInput
          id={id}
          aria-describedby={hintId}
          placeholder="Choose a fruit…"
          showTrigger={false}
        />
        <ComboboxContent>
          <ComboboxEmpty>No fruit found.</ComboboxEmpty>
          <ComboboxList>
            {(fruit: string) => (
              <ComboboxItem key={fruit} value={fruit}>
                {fruit}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <FieldDescription id={hintId}>Choose one fruit.</FieldDescription>
    </Field>
  )
}
