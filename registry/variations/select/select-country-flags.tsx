/**
 * @title Country select with flags
 * @description Group countries by region and show each flag next to its country name.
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

import {
  SelectGroup,
  SelectLabel,
  SelectSeparator,
} from "@/components/ui/select"
const groups = [
  {
    label: "North America",
    items: [
      { value: "ca", label: "Canada", flag: "🇨🇦" },
      { value: "mx", label: "Mexico", flag: "🇲🇽" },
    ],
  },
  {
    label: "Europe",
    items: [
      { value: "fr", label: "France", flag: "🇫🇷" },
      { value: "se", label: "Sweden", flag: "🇸🇪" },
    ],
  },
  {
    label: "Asia",
    items: [
      { value: "in", label: "India", flag: "🇮🇳" },
      { value: "jp", label: "Japan", flag: "🇯🇵" },
    ],
  },
]
const options = groups.flatMap(({ items }) => items)

type Option = (typeof options)[number]

function renderOption(item: Option) {
  return (
    <span className="inline-flex items-center gap-2">
      <span aria-hidden="true">{item.flag}</span>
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
      <SelectTrigger className="w-56" aria-label="Country">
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
        {groups.map((group, index) => (
          <SelectGroup key={group.label}>
            {index > 0 && <SelectSeparator />}
            <SelectLabel>{group.label}</SelectLabel>
            {group.items.map((option) => (
              <SelectItem key={option.value} value={option}>
                {renderOption(option)}
              </SelectItem>
            ))}
          </SelectGroup>
        ))}
      </SelectContent>
    </Select>
  )
}
