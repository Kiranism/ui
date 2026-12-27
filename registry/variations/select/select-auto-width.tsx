/**
 * @title Auto-width select
 * @description Size the trigger to the chosen option instead of using a fixed width.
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
    <Select items={frameworks} defaultValue="next">
      <SelectTrigger aria-label="Framework" className="w-fit">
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
