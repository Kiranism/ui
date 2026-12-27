/**
 * @title Select with avatars and handles
 * @description Show photos, full names, and handles in both the list and selected value.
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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const options = [
  {
    value: "riley",
    label: "Riley Morgan",
    initials: "RM",
    handle: "@riley",
    photo:
      "https://images.unsplash.com/photo-1642243947382-524cecf14085?auto=format&fit=crop&crop=faces&w=96&h=96&q=75",
  },
  {
    value: "jamie",
    label: "Jamie Chen",
    initials: "JC",
    handle: "@jamie",
    photo:
      "https://images.unsplash.com/photo-1585917170055-e40d30c73414?auto=format&fit=crop&crop=faces&w=96&h=96&q=75",
  },
  {
    value: "avery",
    label: "Avery Shah",
    initials: "AS",
    handle: "@avery",
    photo:
      "https://images.unsplash.com/photo-1638105179350-39fa9a8b03d4?auto=format&fit=crop&crop=faces&w=96&h=96&q=75",
  },
]

type Option = (typeof options)[number]

function renderOption(item: Option) {
  return (
    <span className="inline-flex min-w-0 items-center gap-2">
      <Avatar size="sm" aria-hidden="true">
        <AvatarImage src={item.photo} alt="" />
        <AvatarFallback>{item.initials}</AvatarFallback>
      </Avatar>
      <span className="grid text-start">
        <span className="font-medium">{item.label}</span>
        <span className="text-xs text-muted-foreground">{item.handle}</span>
      </span>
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
        aria-label="Assignee"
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
