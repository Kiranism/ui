/**
 * @title Large segmented radio group
 * @description Choose a billing period using larger segmented radio targets.
 * @tags form, billing
 */
"use client"

import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/components/segmented-control"

export default function BillingPeriodRadioGroup() {
  return (
    <SegmentedControl
      aria-label="Billing period"
      defaultValue="monthly"
      size="lg"
    >
      <SegmentedControlItem value="monthly">Monthly</SegmentedControlItem>
      <SegmentedControlItem value="yearly">Yearly</SegmentedControlItem>
    </SegmentedControl>
  )
}
