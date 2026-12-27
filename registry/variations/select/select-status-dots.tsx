/**
 * @title Select with status dots
 * @description Display a text status and matching dot in the trigger and choices.
 * @tags form, filter
 */
"use client"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const options = [
  { value: "live", label: "Live", color: "bg-chart-3" },
  { value: "paused", label: "Paused", color: "bg-chart-4" },
  { value: "archived", label: "Archived", color: "bg-muted-foreground" },
]

type Option = (typeof options)[number]

function renderOption(item: Option) {
  return (
    <span className="inline-flex items-center gap-2">
      <span
        aria-hidden="true"
        className={`size-2 rounded-full ${item.color}`}
      />
      {item.label}
    </span>
  )
}

export default function RichSelectExample() {
  return (
    <Select<Option>
      defaultValue={options[0]}
      itemToValue={(item) => item.value}
      itemToLabel={(item) => item.label}
      isItemEqualToValue={(item, selected) => item.value === selected.value}
    >
      <SelectTrigger className="w-56" aria-label="Project status">
        <SelectValue>
          {({ value }) => {
            const item = value as Option | null
            return item ? renderOption(item) : "Choose an option"
          }}
        </SelectValue>
      </SelectTrigger>
      <SelectContent
        alignItemWithTrigger={false}
        align="start"
        className="max-w-(--available-width) min-w-(--anchor-width)"
      >
        {options.map((option) => (
          <SelectItem key={option.value} value={option}>
            {renderOption(option)}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
