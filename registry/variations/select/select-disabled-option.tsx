/**
 * @title Select with a disabled option
 * @description Skip an unavailable framework while keeping the other options selectable.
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
  { value: "next", label: "Next.js" },
  { value: "astro", label: "Astro", disabled: true },
  { value: "vite", label: "Vite" },
  { value: "svelte", label: "SvelteKit" },
]

export default function SelectionExample() {
  return (
    <Select items={frameworks} defaultValue="next">
      <SelectTrigger aria-label="Framework" className="w-52">
        <SelectValue placeholder="Choose a framework" />
      </SelectTrigger>
      <SelectContent>
        {frameworks.map((option) => (
          <SelectItem
            key={option.value}
            value={option.value}
            disabled={option.disabled}
          >
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
