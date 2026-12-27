/**
 * @title Disabled slider
 * @description Present a fixed value on a disabled control.
 * @tags slider, range, controls
 */
"use client"

import { Slider } from "@/registry/components/slider-control"

export default function LockedLimit() {
  return (
    <div className="grid justify-items-center gap-2">
      <span className="text-sm font-medium">Monthly cap</span>
      <Slider
        disabled
        defaultValue={65}
        aria-label="Monthly cap"
        thumbLabels={["Monthly cap"]}
      />
    </div>
  )
}
