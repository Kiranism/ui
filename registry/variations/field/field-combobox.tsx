/**
 * @title Field with a combobox
 * @description Pick one fruit from a searchable and labeled combobox.
 * @tags form, controls
 */
"use client"

import { Field, FieldLabel, FieldDescription } from "@ui-sdk/react/field"
import {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxEmpty,
} from "@/components/ui/combobox"

export default function Example() {
  return (
    <Field className="grid w-full max-w-sm gap-2">
      <FieldLabel className="text-sm font-medium">Fruit</FieldLabel>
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
        <ComboboxInput placeholder="Choose a fruit…" showTrigger={false} />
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
      <FieldDescription className="text-sm text-muted-foreground">
        Choose one fruit.
      </FieldDescription>
    </Field>
  )
}
