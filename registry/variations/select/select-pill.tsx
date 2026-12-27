/**
 * @title Pill-shaped select
 * @description Give a status select a full-radius trigger.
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
const frameworks = [
  { value: "active", label: "Active" },
  { value: "paused", label: "Paused" },
  { value: "archived", label: "Archived" },
]

export default function SelectionExample() {
  return (
    <Select items={frameworks} defaultValue="active">
      <SelectTrigger
        aria-label="Project status"
        className="w-44 rounded-full px-3.5"
      >
        <SelectValue placeholder="Choose a status" />
      </SelectTrigger>
      <SelectContent>
        {frameworks.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
