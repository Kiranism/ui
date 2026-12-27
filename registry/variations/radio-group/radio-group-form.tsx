/**
 * @title Radio group in a form
 * @description Include a selected summary frequency in a native form submission.
 * @tags form, settings
 */
"use client"

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

import * as React from "react"
import { Button } from "@/components/ui/button"

const frequencies = [
  { value: "daily", label: "Daily", detail: "A summary each weekday." },
  { value: "weekly", label: "Weekly", detail: "One summary each Monday." },
  {
    value: "monthly",
    label: "Monthly",
    detail: "One summary at the start of the month.",
  },
]

export default function RadioFrequencyForm() {
  const [saved, setSaved] = React.useState("")

  return (
    <form
      className="grid w-full max-w-xs gap-3"
      onSubmit={(event) => {
        event.preventDefault()
        const value = new FormData(event.currentTarget).get("frequency")
        setSaved(
          frequencies.find((option) => option.value === value)?.label ?? ""
        )
      }}
    >
      <RadioGroup
        aria-label="Summary frequency"
        name="frequency"
        defaultValue="weekly"
        required
      >
        {frequencies.map(({ value, label }) => (
          <label key={value} className="flex items-center gap-2 text-sm">
            <RadioGroupItem value={value} aria-label={label} />
            {label}
          </label>
        ))}
      </RadioGroup>
      <Button type="submit" size="sm" className="justify-self-start">
        Save frequency
      </Button>
      {saved && (
        <p role="status" className="text-sm text-muted-foreground">
          Saved: {saved}
        </p>
      )}
    </form>
  )
}
