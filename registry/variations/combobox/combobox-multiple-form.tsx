/**
 * @title Multiple combobox in a form
 * @description Submit several selected values and validate that the form has at least one selection.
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
import { XIcon } from "lucide-react"
import * as React from "react"
import { FieldError } from "@/components/ui/field"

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

  const [invalid, setInvalid] = React.useState(false)
  const [saved, setSaved] = React.useState<string[]>([])
  const id = React.useId()

  const errorId = `${id}-error`
  return (
    <form
      className="grid w-full max-w-sm gap-2"
      noValidate
      onSubmit={(event) => {
        event.preventDefault()
        const values = new FormData(event.currentTarget)
          .getAll("fruit")
          .map(String)
        setInvalid(!values.length)
        setSaved(values)
      }}
    >
      <label htmlFor={id} className="text-sm font-medium">
        Favorite fruits
      </label>

      <Combobox
        multiple
        name="fruit"
        required
        onValueChange={() => setInvalid(false)}
      >
        <ComboboxChips ref={anchor}>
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
                  id={id}
                  aria-invalid={invalid || undefined}
                  aria-describedby={invalid ? errorId : undefined}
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

      {invalid && (
        <FieldError id={errorId}>Choose at least one fruit.</FieldError>
      )}
      <Button type="submit" size="sm" className="justify-self-start">
        Save fruits
      </Button>
      {saved.length > 0 && (
        <p role="status" className="text-sm text-muted-foreground">
          Saved: {saved.join(", ")}
        </p>
      )}
    </form>
  )
}
