/**
 * @title Disabled combobox
 * @description Show a selected fruit without allowing the field to open or change.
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
      <Combobox disabled defaultValue="Banana">
        <ComboboxInput
          aria-label="Fruit"
          disabled
          placeholder="Choose a fruit"
          showTrigger={false}
        >
          <InputGroupAddon align="inline-end">
            <ComboboxTrigger
              render={<InputGroupButton variant="ghost" size="icon-xs" />}
              disabled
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
