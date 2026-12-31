/**
 * @title Select with option icons
 * @description Show each category icon in both the option and the selected value.
 * @tags form, filter
 */
"use client"

import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { SelectItem, SelectItemIndicator } from "@ui-sdk/react/select"
import {
  CheckIcon,
  ActivityIcon,
  ChartColumnIcon,
  FilesIcon,
} from "lucide-react"

const icons = {
  analytics: ChartColumnIcon,
  documents: FilesIcon,
  activity: ActivityIcon,
}

type Option = { value: keyof typeof icons; label: string }

const options: Option[] = [
  { value: "analytics", label: "Analytics" },
  { value: "documents", label: "Documents" },
  { value: "activity", label: "Activity" },
]

function renderOption(item: Option) {
  const Icon = icons[item.value]
  return (
    <span className="inline-flex items-center gap-2">
      <Icon aria-hidden="true" />
      {item.label}
    </span>
  )
}

export default function RichSelectExample() {
  return (
    <Select items={options} defaultValue="analytics">
      <SelectTrigger className="w-56" aria-label="Report category">
        <SelectValue>
          {({ value }) => {
            const item = options.find((option) => option.value === value)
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
          <SelectItem
            key={option.value}
            value={option.value}
            label={option.label}
            className="flex cursor-default items-center justify-between gap-3 rounded-md px-2 py-1.5 text-sm outline-none data-[highlighted]:bg-accent"
          >
            {renderOption(option)}
            <SelectItemIndicator>
              <CheckIcon aria-hidden="true" className="size-4" />
            </SelectItemIndicator>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
