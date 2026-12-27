/**
 * @title Select with option icons
 * @description Show each category icon in both the option and the selected value.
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
import { ActivityIcon, ChartColumnIcon, FilesIcon } from "lucide-react"

const options = [
  { value: "analytics", label: "Analytics", icon: ChartColumnIcon },
  { value: "documents", label: "Documents", icon: FilesIcon },
  { value: "activity", label: "Activity", icon: ActivityIcon },
]

type Option = (typeof options)[number]

function renderOption(item: Option) {
  return (
    <span className="inline-flex items-center gap-2">
      <item.icon aria-hidden="true" />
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
      <SelectTrigger className="w-56" aria-label="Report category">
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
