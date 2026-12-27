/**
 * @title Multiple select with a summary
 * @description Choose several languages and summarize the selection in the trigger.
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

const languages = ["JavaScript", "TypeScript", "Python", "Rust", "Go", "Ruby"]

export default function LanguageMultiSelect() {
  return (
    <Select
      items={languages}
      defaultValue={["JavaScript", "TypeScript"]}
      multiple
    >
      <SelectTrigger aria-label="Programming languages" className="w-52">
        <SelectValue placeholder="Choose languages">
          {({ labels }) =>
            labels.length
              ? `${labels[0]}${labels.length > 1 ? ` (+${labels.length - 1} more)` : ""}`
              : "Choose languages"
          }
        </SelectValue>
      </SelectTrigger>
      <SelectContent alignItemWithTrigger={false}>
        {languages.map((language) => (
          <SelectItem key={language} value={language}>
            {language}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
