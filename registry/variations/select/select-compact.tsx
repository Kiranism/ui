/**
 * @title Compact select
 * @description Use a smaller select trigger in a dense form.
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
  { value: "astro", label: "Astro" },
  { value: "vite", label: "Vite" },
  { value: "svelte", label: "SvelteKit" },
]

export default function SelectionExample() {
  return (
    <Select items={frameworks}>
      <SelectTrigger aria-label="Framework" size="sm" className="w-44">
        <SelectValue placeholder="Choose a framework" />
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
