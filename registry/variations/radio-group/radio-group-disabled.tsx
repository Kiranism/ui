/**
 * @title Disabled radio group
 * @description Show the current radio value while preventing changes.
 * @tags form, settings
 */
"use client"

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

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
  return (
    <RadioGroup
      aria-label="Summary frequency"
      defaultValue="weekly"
      disabled
      className="max-w-xs"
    >
      {frequencies.map((option) => (
        <label key={option.value} className="flex items-start gap-2 text-sm">
          <RadioGroupItem value={option.value} aria-label={option.label} />
          <span className="font-medium">{option.label}</span>
        </label>
      ))}
    </RadioGroup>
  )
}
