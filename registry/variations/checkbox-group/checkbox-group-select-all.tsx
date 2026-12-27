/**
 * @title Checkbox group with select all
 * @description Use one parent checkbox to select every channel, with a mixed state for a partial selection.
 * @tags settings, form
 */
"use client"

import { CheckboxGroup } from "@ui-sdk/react/checkbox"

import { Checkbox } from "@/components/ui/checkbox"

const channels = [
  { value: "email", label: "Email" },
  { value: "push", label: "Push notifications" },
  { value: "webhook", label: "Webhook" },
]

export default function ChannelCheckboxGroup() {
  return (
    <CheckboxGroup
      aria-label="Notification channels"
      defaultValue={["email"]}
      allValues={channels.map(({ value }) => value)}
      className="space-y-2 text-sm"
    >
      <label className="flex items-center gap-2 border-b pb-2 font-medium">
        <Checkbox
          aria-label="Select all channels"
          parent
          className="data-indeterminate:border-primary data-indeterminate:before:h-px data-indeterminate:before:w-2 data-indeterminate:before:bg-primary [&[data-indeterminate]_svg]:hidden"
        />
        Select all channels
      </label>
      {channels.map(({ value, label }) => (
        <label key={value} className="flex items-center gap-2">
          <Checkbox value={value} aria-label={label} />
          {label}
        </label>
      ))}
    </CheckboxGroup>
  )
}
