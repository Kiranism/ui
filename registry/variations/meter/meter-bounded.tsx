/**
 * @title Meter with a custom range
 * @description Read a measurement within a range whose minimum is above zero.
 * @tags status, dashboard
 */
"use client"

import { Meter, MeterLabel, MeterValue } from "@/registry/components/meter"

export default function MeterExample() {
  return (
    <Meter
      value={700}
      min={500}
      max={1000}
      format={(value) => `${value} Mbps`}
      className="w-full max-w-xs"
    >
      <MeterLabel>Connection capacity</MeterLabel>
      <MeterValue />
    </Meter>
  )
}
