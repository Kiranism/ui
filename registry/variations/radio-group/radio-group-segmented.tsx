/**
 * @title Segmented radio group
 * @description Choose a billing period using a standard segmented radio control.
 * @tags form, billing
 */
"use client"

import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/components/segmented-control"

export default function BillingPeriodRadioGroup() {
  return (
    <SegmentedControl aria-label="Billing period" defaultValue="monthly">
      <SegmentedControlItem value="monthly">Monthly</SegmentedControlItem>
      <SegmentedControlItem value="yearly">Yearly</SegmentedControlItem>
    </SegmentedControl>
  )
}
