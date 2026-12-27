/**
 * @title Basic checkbox
 * @description Choose whether to include archived records.
 * @tags settings, form
 */
"use client"

import { Checkbox } from "@/components/ui/checkbox"

export default function SettingExample() {
  return (
    <label className="flex items-start gap-2 text-sm">
      <Checkbox aria-label="Include archived records" />
      Include archived records
    </label>
  )
}
