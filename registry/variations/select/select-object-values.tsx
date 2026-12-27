/**
 * @title Select with object values
 * @description Keep the selected object and show its name and command without losing the stable value ID.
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
  { value: "next", label: "Next.js", command: "npx create-next-app" },
  { value: "astro", label: "Astro", command: "npm create astro" },
  { value: "vite", label: "Vite", command: "npm create vite" },
]

type Option = (typeof options)[number]

function renderOption(item: Option) {
  return (
    <span className="grid text-start">
      <span>{item.label}</span>
      <code className="text-xs text-muted-foreground">{item.command}</code>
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
      <SelectTrigger
        className="h-auto min-h-8 w-60 py-1.5 data-[size=default]:h-auto"
        aria-label="Project framework"
      >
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
