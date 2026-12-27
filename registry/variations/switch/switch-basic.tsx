/**
 * @title Basic switch
 * @description Turn weekly summary emails on or off.
 * @tags settings, form
 */
"use client"

import { Switch } from "@/components/ui/switch"

export default function SettingExample() {
  return (
    <label className="flex items-start gap-2 text-sm">
      <Switch aria-label="Weekly summaries" />
      Weekly summaries
    </label>
  )
}
