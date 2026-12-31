/**
 * @title Label for a radio group
 * @description Move focus to the selected delivery option by pressing the group label.
 * @tags form, selection
 */
"use client"

import { useId } from "react"
import { Label } from "@ui-sdk/react/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export default function DeliveryLabel() {
  const id = useId()
  return (
    <div className="grid gap-3 text-sm">
      <Label className="font-medium" htmlFor={id}>
        Delivery method
      </Label>
      <RadioGroup id={id} defaultValue="Standard" className="flex gap-4">
        {["Standard", "Express"].map((method) => (
          <Label key={method} className="flex items-center gap-2">
            <RadioGroupItem value={method} />
            {method}
          </Label>
        ))}
      </RadioGroup>
    </div>
  )
}
