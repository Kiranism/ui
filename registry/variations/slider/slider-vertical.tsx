/**
 * @title Vertical slider
 * @description Adjust a single value on a vertical axis.
 * @tags slider, range, controls
 */
"use client"

import { Slider } from "@/registry/components/slider-control"

export default function ChannelLevel() {
  return (
    <div className="grid justify-items-center gap-2">
      <span className="text-sm font-medium">Channel gain</span>
      <Slider
        orientation="vertical"
        defaultValue={72}
        aria-label="Channel gain"
        thumbLabels={["Channel gain"]}
      />
    </div>
  )
}
