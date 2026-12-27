/**
 * @title Basic combobox
 * @description Find and select a fruit from a searchable list.
 * @tags form, filter
 */
"use client"

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
} from "@/components/ui/combobox"
import { InputGroupAddon, InputGroupButton } from "@/components/ui/input-group"

const fruits = [
  "Apple",
  "Apricot",
  "Banana",
  "Cherry",
  "Grape",
  "Orange",
  "Peach",
  "Pear",
]

export default function FruitCombobox() {
  return (
    <div className="grid w-full max-w-xs gap-1.5">
      <Combobox>
        <ComboboxInput
          aria-label="Fruit"
          placeholder="Choose a fruit"
          showTrigger={false}
        >
          <InputGroupAddon align="inline-end">
            <ComboboxTrigger
              render={<InputGroupButton variant="ghost" size="icon-xs" />}
              aria-label="Show fruit options"
            />
          </InputGroupAddon>
        </ComboboxInput>

        <ComboboxContent>
          <ComboboxEmpty>No fruits found.</ComboboxEmpty>
          <ComboboxList>
            {fruits.map((item) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            ))}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  )
}
