/**
 * @title Grouped select
 * @description Separate frontend and backend options with visible group labels.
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

import {
  SelectGroup,
  SelectLabel,
  SelectSeparator,
} from "@/components/ui/select"

const groups = [
  {
    label: "Frontend",
    items: [
      { value: "react", label: "React" },
      { value: "svelte", label: "Svelte" },
    ],
  },
  {
    label: "Backend",
    items: [
      { value: "fastify", label: "Fastify" },
      { value: "hono", label: "Hono" },
    ],
  },
]

export default function GroupedFrameworkSelect() {
  return (
    <Select items={groups.flatMap(({ items }) => items)}>
      <SelectTrigger aria-label="Stack framework" className="w-52">
        <SelectValue placeholder="Choose a framework" />
      </SelectTrigger>
      <SelectContent>
        {groups.map((group, index) => (
          <SelectGroup key={group.label}>
            {index > 0 && <SelectSeparator />}
            <SelectLabel>{group.label}</SelectLabel>
            {group.items.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        ))}
      </SelectContent>
    </Select>
  )
}
