/**
 * @title Disabled checkbox
 * @description Show a locked selection that people cannot change.
 * @tags settings, form
 */
"use client"

import { Checkbox } from "@/components/ui/checkbox"

export default function SettingExample() {
  return (
    <label className="flex items-start gap-2 text-sm">
      <Checkbox aria-label="Required audit log" defaultChecked disabled />
      Required audit log
    </label>
  )
}
