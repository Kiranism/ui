/**
 * @title Combobox with a visible label
 * @description Connect the visible label to its searchable input.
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
import { useId } from "react"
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
  const id = useId()
  return (
    <div className="grid w-full max-w-xs gap-1.5">
      <Combobox>
        <label htmlFor={id} className="text-sm font-medium">
          Fruit
        </label>
        <ComboboxInput id={id} placeholder="Choose a fruit" showTrigger={false}>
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
