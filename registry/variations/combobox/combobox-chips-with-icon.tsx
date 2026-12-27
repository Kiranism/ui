/**
 * @title Multiple combobox with a leading icon
 * @description Keep a search icon before the selected chips and search field.
 * @tags form, filter
 */
"use client"

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"
import { SearchIcon, XIcon } from "lucide-react"

import { ComboboxChipRemove } from "@ui-sdk/react/combobox"
import { Button } from "@/components/ui/button"
import {
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxValue,
  useComboboxAnchor,
} from "@/components/ui/combobox"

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

export default function FruitChipsCombobox() {
  const anchor = useComboboxAnchor()

  return (
    <div className="w-full max-w-sm">
      <Combobox multiple defaultValue={["Apple", "Cherry"]}>
        <ComboboxChips ref={anchor}>
          <SearchIcon
            aria-hidden="true"
            className="mx-1 size-4 text-muted-foreground"
          />
          <ComboboxValue>
            {(value: string[]) => (
              <>
                {value.map((item) => (
                  <ComboboxChip value={item} key={item} showRemove={false}>
                    {item}
                    <ComboboxChipRemove
                      aria-label={`Remove ${item}`}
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
                ))}
                <ComboboxChipsInput
                  aria-label="Favorite fruits"
                  placeholder={value.length ? "Add more…" : "Choose fruits"}
                />
              </>
            )}
          </ComboboxValue>
        </ComboboxChips>
        <ComboboxContent anchor={anchor}>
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
