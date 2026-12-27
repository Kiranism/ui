/**
 * @title Icon only
 * @description Compact icons with names for screen readers, agents and tooltips.
 * @tags view, toolbar
 */
"use client"

import { AlignCenterIcon, AlignLeftIcon, AlignRightIcon } from "lucide-react"

import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/components/segmented-control"

const items = [
  { value: "left", label: "Align left", icon: AlignLeftIcon },
  { value: "center", label: "Align center", icon: AlignCenterIcon },
  { value: "right", label: "Align right", icon: AlignRightIcon },
]

export default function SegmentedControlIconOnly() {
  return (
    <SegmentedControl aria-label="Text alignment" defaultValue="left">
      {items.map((item) => (
        <SegmentedControlItem
          key={item.value}
          value={item.value}
          aria-label={item.label}
          title={item.label}
          className="w-8 px-0"
        >
          <item.icon aria-hidden="true" />
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  )
}
