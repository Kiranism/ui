/**
 * @title View switcher with icons
 * @description Icon and label for list, grid and board views.
 * @tags view, toolbar
 */
"use client"

import { KanbanIcon, LayoutGridIcon, ListIcon } from "lucide-react"

import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/components/segmented-control"

export default function SegmentedControlIcons() {
  return (
    <SegmentedControl aria-label="View" defaultValue="grid">
      <SegmentedControlItem value="list">
        <ListIcon aria-hidden="true" />
        List
      </SegmentedControlItem>
      <SegmentedControlItem value="grid">
        <LayoutGridIcon aria-hidden="true" />
        Grid
      </SegmentedControlItem>
      <SegmentedControlItem value="board">
        <KanbanIcon aria-hidden="true" />
        Board
      </SegmentedControlItem>
    </SegmentedControl>
  )
}
