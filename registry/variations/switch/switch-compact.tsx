/**
 * @title Compact switch
 * @description Fit a named switch into a dense settings row.
 * @tags settings, form
 */
"use client"

import { Switch } from "@/components/ui/switch"

export default function SettingExample() {
  return (
    <label className="flex items-start gap-2 text-sm">
      <Switch aria-label="Notification sounds" size="sm" />
      Notification sounds
    </label>
  )
}
