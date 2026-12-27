/**
 * @title Checkbox group
 * @description Choose several independently selectable notification channels.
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
      className="space-y-2 text-sm"
    >
      {channels.map(({ value, label }) => (
        <label key={value} className="flex items-center gap-2">
          <Checkbox value={value} aria-label={label} />
          {label}
        </label>
      ))}
    </CheckboxGroup>
  )
}
