/**
 * @title Radio group with choice cards
 * @description Make the whole bordered option card an interactive radio label.
 * @tags form, settings
 */
"use client"

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useId } from "react"

const frequencies = [
  { value: "daily", label: "Daily", detail: "A summary each weekday." },
  { value: "weekly", label: "Weekly", detail: "One summary each Monday." },
  {
    value: "monthly",
    label: "Monthly",
    detail: "One summary at the start of the month.",
  },
]

export default function FrequencyRadioGroup() {
  const id = useId()
  return (
    <RadioGroup
      aria-label="Summary frequency"
      defaultValue="weekly"
      className="max-w-xs"
    >
      {frequencies.map((option) => (
        <label
          key={option.value}
          className="flex cursor-pointer items-start gap-2 rounded-lg border p-3 text-sm hover:bg-muted/50 has-focus-visible:ring-2 has-focus-visible:ring-ring has-data-checked:border-primary/50 has-data-checked:bg-muted/50"
        >
          <RadioGroupItem
            value={option.value}
            aria-label={option.label}
            aria-describedby={`${id}-${option.value}`}
          />
          <span className="font-medium">
            {option.label}
            <span
              className="block text-xs font-normal text-muted-foreground"
              id={`${id}-${option.value}`}
            >
              {option.detail}
            </span>
          </span>
        </label>
      ))}
    </RadioGroup>
  )
}
