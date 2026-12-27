/**
 * @title Select with a visible label
 * @description Associate a visible label with the select trigger.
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
import { useId } from "react"

const frameworks = [
  { value: "next", label: "Next.js" },
  { value: "astro", label: "Astro" },
  { value: "vite", label: "Vite" },
  { value: "svelte", label: "SvelteKit" },
]

export default function SelectionExample() {
  const id = useId()
  return (
    <div className="grid w-52 gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        Framework
      </label>
      <Select items={frameworks} defaultValue="next">
        <SelectTrigger className="w-full" id={id}>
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
    </div>
  )
}
