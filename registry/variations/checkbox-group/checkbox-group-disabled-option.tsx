/**
 * @title Checkbox group with a disabled option
 * @description Keep a channel locked while allowing changes to the other options.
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
          <Checkbox
            value={value}
            aria-label={label}
            disabled={value === "webhook"}
          />
          {label}
        </label>
      ))}
    </CheckboxGroup>
  )
}
