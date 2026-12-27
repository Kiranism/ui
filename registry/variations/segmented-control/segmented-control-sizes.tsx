/**
 * @title Sizes
 * @description Small, default and large.
 * @tags view
 */
"use client"

import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/components/segmented-control"

const sizes = ["sm", "default", "lg"] as const

export default function SegmentedControlSizes() {
  return (
    <div className="flex flex-col items-center gap-4">
      {sizes.map((size) => (
        <SegmentedControl
          key={size}
          size={size}
          aria-label={`Billing period, ${size}`}
          defaultValue="monthly"
        >
          <SegmentedControlItem value="monthly">Monthly</SegmentedControlItem>
          <SegmentedControlItem value="yearly">Yearly</SegmentedControlItem>
        </SegmentedControl>
      ))}
    </div>
  )
}
