/**
 * @title Meter with a formatted value
 * @description Show the raw reading and its maximum in a custom format.
 * @tags status, dashboard
 */
"use client"

import { Meter, MeterLabel, MeterValue } from "@/registry/components/meter"

export default function MeterExample() {
  return (
    <Meter
      value={3}
      max={5}
      format={(value) => `${value} of 5`}
      className="w-full max-w-xs"
    >
      <MeterLabel>Quality rating</MeterLabel>
      <MeterValue />
    </Meter>
  )
}
