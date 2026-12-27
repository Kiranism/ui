/**
 * @title Vertical
 * @description Stacked options, like a settings section picker.
 * @tags settings, navigation
 */
"use client"

import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/components/segmented-control"

export default function SegmentedControlVertical() {
  return (
    <SegmentedControl
      aria-label="Density"
      orientation="vertical"
      defaultValue="comfortable"
      className="w-40"
    >
      <SegmentedControlItem value="compact">Compact</SegmentedControlItem>
      <SegmentedControlItem value="comfortable">
        Comfortable
      </SegmentedControlItem>
      <SegmentedControlItem value="spacious">Spacious</SegmentedControlItem>
    </SegmentedControl>
  )
}
