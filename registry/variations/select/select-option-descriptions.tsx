/**
 * @title Select with descriptions in options
 * @description Describe every option in the list while keeping the selected trigger label short.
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
  {
    value: "starter",
    label: "Starter",
    detail: "One workspace and basic reports",
  },
  {
    value: "team",
    label: "Team",
    detail: "Shared reports and team permissions",
  },
  {
    value: "business",
    label: "Business",
    detail: "Multiple workspaces and audit exports",
  },
]

type Option = (typeof options)[number]

function renderOption(item: Option) {
  return (
    <span className="grid">
      <span>{item.label}</span>
      <span className="text-xs text-muted-foreground">{item.detail}</span>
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
      <SelectTrigger className="w-56" aria-label="Plan">
        <SelectValue>
          {({ value }) => {
            const item = value as Option | null
            return item ? item.label : "Choose an option"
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
