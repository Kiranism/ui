/**
 * @title Disabled switch
 * @description Show a setting locked by the workspace administrator.
 * @tags settings, form
 */
"use client"

import { Switch } from "@/components/ui/switch"

export default function SettingExample() {
  return (
    <label className="flex items-start gap-2 text-sm">
      <Switch aria-label="External sharing" disabled />
      External sharing
    </label>
  )
}
