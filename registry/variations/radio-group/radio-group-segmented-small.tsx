/**
 * @title Small segmented radio group
 * @description Choose a billing period using a compact segmented radio control.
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
      size="sm"
    >
      <SegmentedControlItem value="monthly">Monthly</SegmentedControlItem>
      <SegmentedControlItem value="yearly">Yearly</SegmentedControlItem>
    </SegmentedControl>
  )
}
