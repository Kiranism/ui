/**
 * @title Select with a trigger icon
 * @description Use a single leading icon to identify the whole select field.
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
import { CableIcon } from "lucide-react"

const frameworks = [
  { value: "next", label: "Next.js" },
  { value: "astro", label: "Astro" },
  { value: "vite", label: "Vite" },
  { value: "svelte", label: "SvelteKit" },
]

export default function SelectionExample() {
  return (
    <Select items={frameworks} defaultValue="next">
      <SelectTrigger aria-label="Framework" className="w-52">
        <CableIcon aria-hidden="true" className="text-muted-foreground" />
        <SelectValue placeholder="Choose a framework" />
      </SelectTrigger>
      <SelectContent alignItemWithTrigger={false} align="start">
        {frameworks.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
