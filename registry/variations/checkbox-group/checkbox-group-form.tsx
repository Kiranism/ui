/**
 * @title Checkbox group in a form
 * @description Submit multiple selections together and display which channels were saved.
 * @tags settings, form
 */
"use client"

import * as React from "react"
import { CheckboxGroup } from "@ui-sdk/react/checkbox"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"

const channels = [
  { value: "email", label: "Email" },
  { value: "push", label: "Push notifications" },
  { value: "webhook", label: "Webhook" },
]

export default function CheckboxGroupForm() {
  const [saved, setSaved] = React.useState<string[] | null>(null)

  return (
    <form
      className="space-y-3"
      onSubmit={(event) => {
        event.preventDefault()
        const selected = new FormData(event.currentTarget).getAll("channels")
        setSaved(
          channels
            .filter(({ value }) => selected.includes(value))
            .map(({ label }) => label)
        )
      }}
    >
      <CheckboxGroup
        aria-label="Delivery channels"
        name="channels"
        required
        defaultValue={["email"]}
        className="space-y-2 text-sm"
      >
        {channels.map(({ value, label }) => (
          <label key={value} className="flex items-center gap-2">
            <Checkbox value={value} aria-label={label} />
            {label}
          </label>
        ))}
      </CheckboxGroup>
      <Button size="sm" type="submit">
        Save channels
      </Button>
      {saved && (
        <p role="status" className="text-sm text-muted-foreground">
          Saved: {saved.join(", ")}
        </p>
      )}
    </form>
  )
}
