/**
 * @title Field with a multiple combobox
 * @description Select several fruits and remove selected chips from the labeled field.
 * @tags form, controls
 */
"use client"

import { ComboboxChipRemove } from "@ui-sdk/react/combobox"
import { XIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Field, FieldLabel, FieldDescription } from "@ui-sdk/react/field"
import {
  Combobox,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxEmpty,
  ComboboxChips,
  ComboboxValue,
  ComboboxChip,
  ComboboxChipsInput,
  useComboboxAnchor,
} from "@/components/ui/combobox"

export default function Example() {
  const anchor = useComboboxAnchor()

  return (
    <Field className="grid w-full max-w-sm gap-2">
      <FieldLabel className="text-sm font-medium">Fruits</FieldLabel>
      <Combobox
        multiple
        defaultValue={["Apple", "Strawberry"]}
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
        <ComboboxChips ref={anchor}>
          <ComboboxValue>
            {(values: string[]) =>
              values.map((fruit) => (
                <ComboboxChip
                  key={fruit}
                  aria-label={fruit}
                  value={fruit}
                  showRemove={false}
                >
                  {fruit}
                  <ComboboxChipRemove
                    aria-label={`Remove ${fruit}`}
                    render={
                      <Button
                        variant="ghost"
                        size="icon-xs"
                        className="size-5"
                      />
                    }
                  >
                    <XIcon aria-hidden="true" />
                  </ComboboxChipRemove>
                </ComboboxChip>
              ))
            }
          </ComboboxValue>
          <ComboboxChipsInput placeholder="Choose fruits…" />
        </ComboboxChips>
        <ComboboxContent anchor={anchor}>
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
        Choose one or more fruits.
      </FieldDescription>
    </Field>
  )
}
