/**
 * @title Meter with a label and value
 * @description Pair a storage reading with a visible label and percentage.
 * @tags status, dashboard
 */
"use client"

import { Meter, MeterLabel, MeterValue } from "@/registry/components/meter"

export default function MeterExample() {
  return (
    <Meter value={75} className="w-full max-w-xs">
      <MeterLabel>Storage used</MeterLabel>
      <MeterValue />
    </Meter>
  )
}
