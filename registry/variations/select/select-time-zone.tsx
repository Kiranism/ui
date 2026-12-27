/**
 * @title Time zone select
 * @description Choose a named time zone from an offset-sorted list.
 * @tags form, scheduling
 */
"use client"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { useTimeZoneOptions } from "@/registry/lib/time-zone-options"

export default function TimeZoneSelect() {
  const timeZoneOptions = useTimeZoneOptions()
  return (
    <Select items={timeZoneOptions} defaultValue="Europe/London">
      <SelectTrigger aria-label="Time zone" className="w-full max-w-72">
        <SelectValue />
      </SelectTrigger>
      <SelectContent alignItemWithTrigger={false}>
        {timeZoneOptions.map(({ value, label }) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
