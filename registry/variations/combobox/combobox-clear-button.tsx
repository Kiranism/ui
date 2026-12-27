/**
 * @title Combobox with a clear button
 * @description Clear the committed selection and the input using a separate action.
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
import { ComboboxClear } from "@ui-sdk/react/combobox"
import { XIcon } from "lucide-react"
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
      <Combobox defaultValue="Apple">
        <ComboboxInput
          aria-label="Fruit"
          placeholder="Choose a fruit"
          showTrigger={false}
        >
          <InputGroupAddon align="inline-end">
            <ComboboxClear
              aria-label="Clear selected fruit"
              render={<InputGroupButton size="icon-xs" variant="ghost" />}
            >
              <XIcon aria-hidden="true" />
            </ComboboxClear>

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
