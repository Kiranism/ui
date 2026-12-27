/**
 * @title Select with a left-hand text label
 * @description Keep the field label inside the trigger before the selected language.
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
  { value: "en", label: "English" },
  { value: "fr", label: "French" },
  { value: "ja", label: "Japanese" },
]

type Option = (typeof options)[number]

function renderOption(item: Option) {
  return <span>{item.label}</span>
}

export default function RichSelectExample() {
  return (
    <Select<Option>
      defaultValue={options[0]}
      itemToValue={(item) => item.value}
      itemToLabel={(item) => item.label}
      isItemEqualToValue={(item, selected) => item.value === selected.value}
    >
      <SelectTrigger className="w-56" aria-label="Language">
        <SelectValue>
          {({ value }) => {
            const item = value as Option | null
            return item ? (
              <span>
                <span className="text-muted-foreground">Language:</span>{" "}
                {item.label}
              </span>
            ) : (
              "Choose an option"
            )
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
