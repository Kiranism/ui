/**
 * @title Label for a text input
 * @description Focus a text input by pressing its visible label.
 * @tags form, controls
 */
"use client"

import { useId } from "react"
import { Label } from "@ui-sdk/react/label"
import { Input } from "@/components/ui/input"

export default function ProjectLabel() {
  const id = useId()
  return (
    <div className="grid w-full max-w-xs gap-2">
      <Label htmlFor={id} className="text-sm font-medium">
        Project name
      </Label>
      <Input id={id} placeholder="Atlas" />
    </div>
  )
}
