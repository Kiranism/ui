/**
 * @title Single combobox in a form
 * @description Submit a committed option rather than the text in the combobox query.
 * @tags form, validation
 */
"use client"

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { FieldError } from "@/components/ui/field"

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

export default function FruitComboboxForm() {
  const id = React.useId()
  const errorId = `${id}-error`
  const [error, setError] = React.useState(false)
  const [saved, setSaved] = React.useState("")

  return (
    <form
      className="grid w-full max-w-xs gap-2"
      noValidate
      onSubmit={(event) => {
        event.preventDefault()
        const fruit = String(
          new FormData(event.currentTarget).get("fruit") ?? ""
        )
        setError(!fruit)
        if (fruit) setSaved(fruit)
      }}
    >
      <label htmlFor={id} className="text-sm font-medium">
        Favorite fruit
      </label>
      <Combobox
        name="fruit"
        required
        onValueChange={(value) => {
          if (value) setError(false)
        }}
      >
        <ComboboxInput
          id={id}
          aria-invalid={error || undefined}
          aria-describedby={error ? errorId : undefined}
          placeholder="Find a fruit"
          showTrigger={false}
        />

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
      {error && (
        <FieldError id={errorId}>Select a fruit from the list.</FieldError>
      )}
      <Button type="submit" size="sm" className="justify-self-start">
        Save fruit
      </Button>
      {saved && (
        <p role="status" className="text-sm text-muted-foreground">
          Saved: {saved}
        </p>
      )}
    </form>
  )
}
